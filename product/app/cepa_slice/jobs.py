"""Bounded job runner: concurrency cap, cancellation, timeout, states.

Resource governance prototype: hard caps we can enforce in-process
(concurrency, timeout, cancel flag); OS-level CPU/RAM limits are NOT
claimed — see docs/architecture/phase-1/09-resource-governance.md.
"""
from __future__ import annotations

import threading
import time
import uuid
from concurrent.futures import ThreadPoolExecutor


class Job:
    def __init__(self, name, fn):
        self.id = uuid.uuid4().hex[:8]
        self.name, self.fn = name, fn
        self.state = "queued"  # queued|running|done|failed|cancelled|timeout
        self.result, self.error = None, None
        self.cancel_event = threading.Event()
        self.started = self.finished = None

    def report(self):
        return {"id": self.id, "name": self.name, "state": self.state,
                "error": self.error,
                "seconds": round((self.finished or time.time()) - self.started, 3)
                if self.started else None}


class JobRunner:
    PROFILES = {"lightweight": 1, "balanced": 3}

    def __init__(self, profile: str = "lightweight"):
        self.profile = profile
        self.pool = ThreadPoolExecutor(max_workers=self.PROFILES[profile])
        self.jobs: dict[str, Job] = {}

    def submit(self, name, fn, timeout: float = 30.0) -> Job:
        job = Job(name, fn)
        self.jobs[job.id] = job

        def run():
            if job.cancel_event.is_set():
                job.state, job.finished = "cancelled", time.time()
                return
            job.state, job.started = "running", time.time()
            timer = threading.Timer(timeout, job.cancel_event.set)
            timer.start()
            try:
                job.result = fn(job.cancel_event)
                job.state = "cancelled" if job.cancel_event.is_set() else "done"
            except Exception as exc:  # failure of one job must not kill others
                job.state, job.error = "failed", f"{type(exc).__name__}: {exc}"
            finally:
                timer.cancel()
                job.finished = time.time()

        self.pool.submit(run)
        return job

    def retry(self, job_id: str, timeout: float = 30.0):
        old = self.jobs.get(job_id)
        if not old or old.state not in ("failed", "cancelled", "timeout"):
            return None
        return self.submit(old.name + " (retry)", old.fn, timeout=timeout)

    def cancel(self, job_id: str) -> bool:
        job = self.jobs.get(job_id)
        if not job:
            return False
        job.cancel_event.set()
        return True

    def shutdown(self):
        self.pool.shutdown(wait=True)

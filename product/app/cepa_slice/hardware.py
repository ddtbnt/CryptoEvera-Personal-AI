"""Hardware/environment probe — the ONLY platform-specific module.

Each field carries value + source + confidence. Undetectable fields stay
None/UNKNOWN; they are never upgraded to a positive compatibility result.
No serial numbers, MAC addresses, hostnames or usernames are collected.
"""
from __future__ import annotations

import os
import platform
import shutil


def _ram_gb() -> tuple[float | None, float | None, str]:
    if platform.system() == "Linux":
        try:
            info = {}
            for line in open("/proc/meminfo", encoding="utf-8").readlines():
                k, _, v = line.partition(":")
                info[k] = int(v.split()[0]) / 1024 / 1024
            return round(info["MemTotal"], 2), round(info.get("MemAvailable", 0), 2), "/proc/meminfo"
        except (OSError, KeyError, ValueError):
            pass
    if platform.system() == "Windows":
        try:
            import ctypes

            class _MS(ctypes.Structure):
                _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                            ("ullTotalPhys", ctypes.c_ulonglong),
                            ("ullAvailPhys", ctypes.c_ulonglong),
                            ("ullTotalPageFile", ctypes.c_ulonglong),
                            ("ullAvailPageFile", ctypes.c_ulonglong),
                            ("ullTotalVirtual", ctypes.c_ulonglong),
                            ("ullAvailVirtual", ctypes.c_ulonglong),
                            ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]

            ms = _MS()
            ms.dwLength = ctypes.sizeof(_MS)
            if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms)):  # type: ignore[attr-defined]
                return (round(ms.ullTotalPhys / 2**30, 2),
                        round(ms.ullAvailPhys / 2**30, 2), "GlobalMemoryStatusEx")
        except Exception:
            pass
    if platform.system() == "Darwin":
        try:
            import subprocess
            total = int(subprocess.check_output(["sysctl", "-n", "hw.memsize"])) / 2**30
            return round(total, 2), None, "sysctl hw.memsize (available: not probed)"
        except Exception:
            pass
    return None, None, "unavailable"


def probe(workspace: str = ".") -> dict:
    total, available, ram_source = _ram_gb()
    disk = shutil.disk_usage(workspace)
    return {
        "os": {"value": f"{platform.system()} {platform.release()}",
               "source": "platform", "confidence": "high"},
        "architecture": {"value": platform.machine(), "source": "platform",
                         "confidence": "high"},
        "cpu": {"value": platform.processor() or None,
                "logical_cores": os.cpu_count(),
                "source": "platform/os", "confidence": "medium (model may be empty)"},
        "ram_total_gb": {"value": total, "source": ram_source,
                         "confidence": "high" if total else "unknown"},
        "ram_available_gb": {"value": available, "source": ram_source,
                             "confidence": "medium (transient)" if available else "unknown"},
        "disk_free_gb": {"value": round(disk.free / 2**30, 2),
                         "source": "shutil.disk_usage", "confidence": "high"},
        "gpu": {"value": None, "source": "not probed in this slice",
                "confidence": "unknown — GPU detection != backend verification"},
        "privacy": "No serial/MAC/hostname/username collected; local only.",
    }

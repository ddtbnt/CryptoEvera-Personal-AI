# Hardware Compatibility Strategy

## Goal
Honest, evidence-based guidance for existing hardware. No forced upgrades, no unsupported claims.

## Evaluation inputs
OS; physical and available RAM; CPU architecture/instruction sets; GPU model and actual usable VRAM; integrated vs dedicated graphics; model weight memory; KV cache; context length; runtime overhead; concurrent applications; disk space; backend/model compatibility.

Never recommend from file size or advertised GPU specs alone. Provide separate CPU and GPU assessments where appropriate. Prioritize practical low-cost configurations and the 8 GB RAM workspace baseline (workspace must work without local AI).

## Recommendation output
Each recommendation states: fits / fits with limits / does not fit; expected context length; estimated memory breakdown; runtime/backend; model license and provenance; download size; known benchmark evidence and its hardware; uncertainty. Benchmarks must record exact hardware, OS, runtime/model versions and method.

## Catalog data
Model/runtime records follow `catalog/schemas/model-record.schema.json` and the tool schema. No model is officially recommended until license, provenance and compatibility evidence are reviewed.

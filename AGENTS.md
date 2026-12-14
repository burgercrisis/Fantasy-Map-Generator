Azgaar's Fantasy Map Generator is a web application for procedurally generating, editing, and visualizing fantasy maps. Read the `CONTEXT.md` file in the root.

For deeper knowledge, consult the `docs/` directory, especially `docs/architecture/architecture.md` and `docs/architecture/data-model.md`.

Keep comments short and to the point. Don't repeat information that is in docs. Prefer one-liners or no comments.

## Agent delegation (this repo only)

- Precision Loop (`precision_loop`, `.kilo/agent/precision_loop.md`, mode: all): the orchestrator may delegate correctness-critical work to it via `subagent_type="precision_loop"` — namebase audits/research (rules R1–R4 in that file), bulk edits, refactors. Require pasted raw tool evidence before accepting its COMPLETE claims; its returns follow the DONE/BLOCKED/CRITICAL handoff contract.

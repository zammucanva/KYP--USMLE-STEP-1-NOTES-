# CV Recovery Record — post-wipe persistence architecture

## The 2026-11-27 wipe
All cardiovascular production after `dd034d1` (Public Health closure, 2026-11-22)
was lost: the sandbox snapshot excludes the 1.4G `.git` and the Nov-22 incremental
bundles perished with `download/`. Recovered inputs: the verbatim census notes +
rationale fragments captured in tool-results, the surviving `gen_cv16/17/20` pins,
and fresh source walks of pdf 305-350.

## Persistence architecture (from now on)
1. Local commit per microtask (always).
2. **Incremental bundle `dd034d1..main`** at `download/cv-recovery-dd034d1-to-head.bundle`
   + root mirror copy `cv-checkpoint-root-copy.bundle` — refreshed after EVERY batch
   commit. Text-only commits keep this bundle small enough to survive sandbox
   snapshots (the 1.4G of historical QA screenshot blobs stay in history; no new
   heavy binaries are committed).
3. GitHub mirror via MCP `push_files` for recovery records and, where feasible,
   content files. Local `git push` is impossible (no credentials since Nov 22).

## Restore procedure (any machine)
```bash
git clone --single-branch https://github.com/zammucanva/KYP--USMLE-STEP-1-NOTES-.git kyp-usmle-notes
cd kyp-usmle-notes
git fetch /path/to/cv-recovery-dd034d1-to-head.bundle main:main   # or the root copy
# checkout main; bun install; stage the two PDFs at upload/; bun scripts/usmle-pipeline/verify-source.ts
```

## Current chain state
- GitHub remote main: `dd034d1` (Public Health 27/27 — sixth chapter verified)
- Local main: `18b8d65` (census rebuild — 47 topics, CONTRACT GREEN, evidence 4617/4617)
- Incremental bundle: `0c1f6b27c6c352968a155603…` sha256 prefix, HEAD `18b8d65`
- Bare-clone restore test: EXACT match (2026-11-27)

## Next executable actions
- Batch reproduction cv1–cv5 (pdf 306–310): heart-morphogenesis, heart-embryology-structures,
  fetal-circulation, heart-anatomy, cardiac-output-variables
- Then cv6–cv10, cv11–cv15, cv16–cv20, cv21–cv45 through Cardiovascular 47/47.

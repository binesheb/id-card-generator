# id-card-generator — Implementation Roadmap

**Canonical roadmap** · 2026-12-14 · **IN PROGRESS** (source review; runtime NOT ASSESSED)

Repository: `binesheb/id-card-generator`. Establish scope, users, platforms, data classification, interfaces, integrations and lifecycle from committed evidence. Do not infer missing requirements or claim untested controls.

## Standards

Apply proportionately: [NIST SSDF SP 800-218 v1.1](https://csrc.nist.gov/pubs/sp/800/218/final) for secure SDLC; [OWASP ASVS 5.0.0](https://asvs.owasp.org/), [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [Cheat Sheets](https://cheatsheetseries.owasp.org/) for web/API; [CWE](https://cwe.mitre.org/) for weakness classification; [SLSA v1.2](https://slsa.dev/spec/v1.2/) and [OpenSSF Scorecard](https://scorecard.dev/) for supply chain; applicable [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks) and vendor hardening. Select risk-appropriate controls and adapt for data, mobile, desktop, embedded, device or infra systems. This is not a certification claim.

## Requirements and architecture

- [ ] Identify PRD/product brief or record its absence and decision whether needed.
- [ ] Trace requirements to source/config, tests and acceptance evidence.
- [ ] Reconcile stale/conflicting docs; define authoritative source per topic.
- [ ] Document architecture, interfaces, data flows, trust boundaries, threat model and ADRs.
- [ ] Link related security, deployment, release and operations documents.

## Phases

| Phase | Deliverable / exit gate | Status |
|---|---|---|
| P0 Discovery | Inventory PRD, code, tests, dependencies, CI, deployment and docs | NOT ASSESSED |
| P1 Design | Architecture, threat model, data flows, ADRs and acceptance criteria | NOT ASSESSED |
| P2 Foundation | Reproducible build, config/secrets, CI and test harness | NOT ASSESSED |
| P3 Delivery | Traceable features and acceptance tests | NOT ASSESSED |
| P4 Assurance | Security, SCA, static, integration, resilience and recovery tests | NOT ASSESSED |
| P5 Release | Versioning, notes, SBOM, provenance/signing where feasible, deploy/rollback | NOT ASSESSED |
| P6 Operations | Monitoring, alerting, backups/restore, support and vulnerability response | NOT ASSESSED |

## Security and privacy workstream

- [ ] Threat model assets, entry points, trust boundaries and abuse cases.
- [ ] Verify authentication, authorization, least privilege and device/site isolation as relevant.
- [ ] Validate inputs/outputs, injection, file handling, rate limits and abuse controls.
- [ ] Scan secrets; protect credentials in source, logs, CI, images and release artifacts.
- [ ] Review encryption, key/certificate lifecycle, data minimization, retention, deletion and audit.
- [ ] Review dependencies, provenance, licenses, patching, CI permissions, branch protection and workflow pinning.
- [ ] Review network/host/container exposure, service accounts, filesystem permissions and backup/restore.
- [ ] For firmware/devices: device enrollment, debug interfaces, secure boot, signed OTA, anti-rollback and recovery.
- [ ] Track findings with stable ID, severity, confidence, path/line evidence, impact, control mapping, remediation, verification and residual risk.

## Quality and release gates

- [ ] Unit, integration, end-to-end and negative/authorization tests.
- [ ] Static analysis, lint/type checks, dependency/SCA, license and secret scans.
- [ ] IaC/container/device/configuration checks where applicable.
- [ ] SBOM and artifact integrity/provenance; signing where supported.
- [ ] Compatibility, performance and resilience tests as appropriate.
- [ ] Backup restore, migration, rollback and disaster recovery rehearsal for stateful systems.
- [ ] Release requires CI evidence and no unresolved release-blocking findings.

## Deployment and documentation

Document prerequisites, environments, configuration, ports/network flows, secret provisioning, data persistence, migrations, health checks, monitoring, backups/restore, update, rollback, support and EOL. Maintain authoritative PRD, architecture/ADR, SECURITY, testing, installation, operations/recovery and troubleshooting documents where needed; cross-link and avoid duplicate conflicting instructions.

## Work register

Statuses: **NOT ASSESSED, OPEN, PLANNED, IN PROGRESS, BLOCKED, FIXED—UNVERIFIED, VERIFIED, ACCEPTED RISK**. VERIFIED requires implemented fix, test/evidence, reviewer and date. Accepted risk requires rationale, approver and review date.

| ID | Task | Priority | Status | Acceptance evidence |
|---|---|---|---|---|
| ENG-001 | Repository and requirements baseline | High | NOT ASSESSED | Inventory and traceability |
| SEC-001 | Threat model and applicable security review | High | NOT ASSESSED | Threat model and mapped tests |
| QA-001 | Automated quality/security gates | High | NOT ASSESSED | CI reports |
| OPS-001 | Deployment, rollback and recovery validation | High | NOT ASSESSED | Rehearsal or justified N/A |

Each finding must include severity, confidence, path/line, evidence, impact, standard mapping, remediation, verification criteria, dependencies, known owner and residual risk.

## Change control

Documentation-only changes may proceed. Production, credentials, personal data, network exposure, firmware, destructive migrations and persistent storage require explicit approval, backup, change plan and rollback. Never claim a fix without implementation and verification. Reassess every audit cycle; preserve history.

## Review log

| Date | Result |
|---|---|
| 2026-12-14 | Baseline created; project-specific state NOT ASSESSED pending evidence-based audit |


## Project-specific implementation and security register — reviewed 2026-12-24

This register supersedes the one-row 2026-12-14 summary without changing its stable finding ID. Issue [#24](https://github.com/binesheb/id-card-generator/issues/24) remains the linked discussion for IDCARD-SEC-001; existing issue [#14](https://github.com/binesheb/id-card-generator/issues/14) is incorporated as IDCARD-CI-001. Do not open duplicate issues for these tasks. The register below is authoritative for implementation status and verification.

### Scope, lifecycle and evidence

Inspected exact main commit [7a9cab5e8f2527b8863e2fd6fb213fa219fbf80e](https://github.com/binesheb/id-card-generator/commit/7a9cab5e8f2527b8863e2fd6fb213fa219fbf80e): all 23 tracked paths enumerated; README, TEMPLATE, VERSIONING, changelog, app/controller, main/preload/updater, HTML, CSS, SVG, package manifest, smoke tests, CI/Dependabot, ignore file and font README read. Font binaries were not inspected for license or content. GitHub issues #14 and #24 were OPEN when retrieved. Release API reports latest published tag v0.1.5 with installer, portable binary, blockmap and latest.yml, while main package version is 0.2.0; binaries/signatures were not downloaded or verified. Two exact-head success records ([50931555100](https://github.com/binesheb/id-card-generator/actions/runs/50931555100), [50931554910](https://github.com/binesheb/id-card-generator/actions/runs/50931554910)) were inspected at job level and are Dependabot jobs, not application build evidence. Windows build evidence for this exact head remains NOT ASSESSED.

Phase 1 is a local Windows Electron desktop tool for HR/authorized operators to compose and print employee identity cards. Photos, employee identifiers and names, emergency contact/address and blood group are sensitive personal information; use synthetic fixtures only during engineering. Phase 2 HROne API is only a planned integration, not implemented or approved here. README and TEMPLATE are lightweight requirements; VERSIONING is the release policy. No standalone PRD yet; consolidate into this traceability table until the HROne phase needs a separate approved PRD. Do not duplicate requirements or treat provisional artwork coordinates as final. Production usage is NOT ASSESSED.

Trust boundaries: operator → local renderer/form/image decoder and canvas → narrow preload IPC → Electron main process → selected local files; print subsystem and reusable template store are distinct data sinks. Separate outbound connection to GitHub Releases for updates. Threat model includes untrusted local image/template content, renderer script injection, forged IPC, accidental employee record reuse, output overwrite, update/release compromise, and shared workstation privacy. No web/API server in Phase 1; ASVS web verification levels are not applicable to the desktop application as a whole. Use the Electron security checklist, relevant OWASP DOM XSS/input-validation/privacy guidance and applicable Windows host policy/CIS Benchmark; reassess ASVS 5.0 Level 2 before any HROne/backend service integration. NIST SSDF 800-218 v1.1 is the baseline; CWE classifications, SLSA and OpenSSF Scorecard practices help prioritize, not certify compliance.

| Requirement ID | Requirement / source | Linked tasks and verification |
|---|---|---|
| IDC-R01 | README L9–25, 86–105 and TEMPLATE: correct front/back employee fields and photo, approved overlay dimensions, two JPEG files and 600-DPI print target | IDCARD-FUNC-001/002, IDCARD-SEC-004; synthetic rendered cards and printer test |
| IDC-R02 | README L34–35: safe native file save and narrow preload IPC | IDCARD-SEC-001/002; main-process authorization and denial tests |
| IDC-R03 | Templates/editing; preserve reusable artwork separately from employee-specific data | IDCARD-SEC-003; synthetic cross-employee isolation and retention tests |
| IDC-R04 | README L43–84, VERSIONING: consistent version, qualified Windows installation/update | IDCARD-REL-001, IDCARD-CI-001, IDCARD-SUPPLY-001; reproducible build/signature/update and rollback tests |
| IDC-R05 | README L38, 119–121, fonts/README: authorized bundled artwork/fonts before redistribution | IDCARD-GOV-001; documented license/permission inventory |
| IDC-R06 | README L107–113: future HROne integration only under approved scope | NOT ASSESSED; separate threat model, data minimization, access and audit design before implementation |

Proposed ADRs (not accepted decisions): ADR-01 main-owned output capability instead of renderer paths; ADR-02 separate reusable artwork/layout from individual employee records, with explicit opt-in for any retained draft and approved retention; ADR-03 isolated local print path and no untrusted external navigation; ADR-04 verified publisher/signature and exact artifact lineage for update. Obtain project/data owner decision for retention, employee data fields, licensing and signing key custody.

### Single prioritized issue and implementation tracker

Every row is one implementation work item. All owners are unassigned unless a responsible person is explicitly identified; none was established in this review. Dependencies are shown below. Evidence refers to pre-documentation commit above. Reviewer: ChatGPT static review, 2026-12-24, for every row. No fix, security test, application build or artifact verification was performed here; OPEN means unresolved evidence or missing required control, not proof of exploitation.

| ID / severity / confidence / standards | Evidence, impact and assets | Remediation / dependencies | Status and testable acceptance criteria | Verification evidence, reviewer/date, residual risk |
|---|---|---|---|---|
| IDCARD-SEC-001 / High / high / CWE-862, CWE-73, CWE-367; SSDF PW.1, PW.5, PW.8; Electron checklist 13–17 | Prior finding #24 rechecked: electron-main.js L41–58, L70–98; preload.js L3–9: privileged IPC lacks sender validation; directory and basename accepted from renderer, writeFileSync overwrites existing files; window.open handling invokes shell.openExternal without allowlist, no will-navigate restriction. Context isolation, disabled nodeIntegration and sandbox are positive controls. Renderer compromise could write to unintended user-accessible locations or invoke privileged actions. | P0: main-owned directory token bound to current window/frame and explicit dialog; validate sender for every privileged IPC and deny external/main-frame navigation; allow only reviewed external HTTPS destinations; reject invalid/Windows reserved names and path/reparse escapes; exclusive no-overwrite creation, bounded two-JPEG payload, safe cleanup and truthful failure. Coordinate FUNC-001 and SEC-004. | OPEN; allowed export writes exactly two valid files to approved directory; forged sender/path, existing destination, alias/junction, invalid JPEG, oversized batch and unauthorized update/window calls fail closed; cancellation writes nothing and no fallback. | Source and issue #24 still OPEN; ChatGPT 2026-12-24; runtime IPC isolation, Windows permissions and external protocol handling untested. |
| IDCARD-SEC-002 / High / high for unsafe sink, medium for exploitation / CWE-79; SSDF PW.5, PW.7, PW.8; Electron checklist 7/17 | app.js L168,174,177 inserts template name/dynamic status via innerHTML; L157 passes selected path into status. updater-renderer.js L8,16,27–37 inserts version/error/message text into HTML. index.html L4–11 has no explicit CSP. User-controlled or unexpected content may execute in renderer and reach exposed IPC; affects identity data and local write boundary. | P0: use textContent/DOM nodes for untrusted status, constrain template names and update strings; restrictive CSP allowing only required local scripts/assets and explicit data/blob images (adapt dynamic styles/print safely), prohibit arbitrary navigation and test renderer-to-main authorization under SEC-001. | OPEN; hostile synthetic markup and updater error/version strings render as literal text without invoking code or network; CSP blocks inline handlers/foreign script; valid UI status and print/update work. | Static sink identified; no exploit attempted; ChatGPT 2026-12-24; exploitability and effective packaged CSP remain NOT ASSESSED. |
| IDCARD-SEC-003 / High / high / CWE-922, CWE-359 (potential exposure); SSDF PW.1, PW.5, PW.8 | app.js L44–52, L165–174 saves all employee fields plus fully rendered front/back canvases to localStorage under reusable template key; reload assigns composites as artwork and restores employee fields. No deletion/expiry or data minimization in these helpers; existing photo state may survive load. index.html L27 includes a person-like sample placeholder, provenance unknown. Affects sensitive HR/health/contact data and risk of cross-employee print errors. | P0: templates contain only approved original artwork, layout and non-personal settings; explicitly reset employee/photo state on new/load, validate template schema and reject unexpected fields; offer approved opt-in draft storage only after privacy decision and access/retention controls; inventory legacy local data and propose owner-approved migration/removal, never auto-delete; replace person-like fixtures with clearly synthetic values. Dependency: data owner retention decision and SEC-002. | OPEN; synthetic employee A saved/loaded as template for B contains zero A fields/pixels on disk or B output; two clean launches verify isolation; legacy data migration/export/deletion and access restrictions tested before approval; no real employee values in test fixtures. | Static storage path and composed-image behavior; ChatGPT 2026-12-24; existing profile/backup/spool data, real placeholder identity and actual disclosures NOT ASSESSED. |
| IDCARD-SEC-004 / Medium / high / CWE-400; SSDF PW.1, PW.5, PW.8 | app.js L56–57, L135–145, L154, L162, L166–174 decodes arbitrary declared image type and uses natural dimensions for multiple canvases/encoding; main L88–96 accepts unbounded array/base64 bytes and synchronous writes. Large/corrupt files and templates can freeze/exhaust resources; affects availability and potentially partial exports. | P1: define approved maximum bytes/pixels/dimensions and exact allowed formats; validate actual signatures before decode where feasible, bound decoded sizes and output bytes before IPC, limit to exact two JPEGs, validate template schema/size and use nonblocking writes. Preserve production 600-DPI resolution within approved bounds. Dependency: SEC-001/FUNC-002. | OPEN; malformed, over-limit and extreme-dimension synthetic files rejected without process crash or partial writes; approved high-resolution cards render within measured memory/time budget; bounded error reporting. | Static only; ChatGPT 2026-12-24; exact memory/time budget and Windows runtime require measurement. |
| IDCARD-FUNC-001 / High / high / SSDF PW.8, PO.1 | README L17–18, L34 claims native output selection. app.js L155–158 calls saveJpgs(dir,files), but preload.js L5 forwards only payload, main L88–89 expects object with directory/files; cancellation or caught desktop error falls through to browser download. app.js L160 opens print popup; main L79 denies new windows and redirects externally, so packaged print path is inconsistent. Affects output trust, privacy and printing. | P0: agree typed IPC contract with main-owned capability under SEC-001, distinguish success/cancel/error; no browser fallback in desktop mode; implement isolated, explicitly allowed local print path without arbitrary external window; preserve separate browser-preview mode only if intentional. | OPEN; packaged Windows synthetic card export returns success only after two verified files written; native cancel and failed writes produce zero unapproved downloads; print preview and physical test print work without opening external app or exposing identity data; rollback to reviewed known-good package. | Source-level mismatch confirmed; no Windows execution; ChatGPT 2026-12-24; spooler behavior and hardware qualification untested. |
| IDCARD-FUNC-002 / Medium / high / SSDF PO.1, PW.8 | README L25 promises attempt to stamp JFIF density 600 DPI and L103 requires equal front/back dimensions. app.js L136–137 sizes independently, L154 uses raw canvas JPEG dataURL; L202 validates three fields and artwork, but L203 directly binds preview/download/print without central gate. No explicit JFIF density-writing logic found in app.js or main. Users may obtain incomplete/mismatched or unexpected print dimensions. | P1: single validation gate for generate/export/print; enforce approved required fields, equal dimensions, safe filename and approved template; implement or correct clearly documented DPI metadata contract, verify physical card size and font/overlay calibration; owner decides final geometry. Dependency: FUNC-001/SEC-004. | OPEN; incomplete/mismatched fixture cannot export as production card; valid two JPEGs decode at intended dimensions and measured JFIF density or corrected documented contract; printer calibration and visual acceptance on synthetic cards recorded. | Static only; ChatGPT 2026-12-24; actual encoder metadata/printer behavior NOT ASSESSED. |
| IDCARD-REL-001 / High / high for assurance gap / CWE-494 (conditional); SSDF PS.2, PS.3, PW.4, PW.8; SLSA provenance | electron-main.js L13–22, L41–49 and package.json L47–60 implement GitHub updater; workflow L58–62 disables signing identity autodiscovery and L63–87 checks sizes/version/hashes but contains no explicit signature/publisher verification or attestation step. Release API digests are metadata, not independent publisher authentication. Existing binary signature status remains NOT ASSESSED; compromised release/update channel could distribute untrusted code. | P0: establish authorized signing custody, Authenticode publisher identity, verifier-enforced update trust and downgrade rejection; qualified CI validates exact signatures/thumbprint policy, signed provenance/manifest, hashes and atomic release assets; test staging on isolated Windows, retain known-good signed installer. Dependency: CI-001/SUPPLY-001, signing owner approval. No key generation/rotation authorized by this review. | OPEN; correct signed installer/update passes; modified payload, incorrect/unsigned publisher, altered metadata and downgrade fail closed; exact released artifact verified with Windows signatures and provenance; clean install/update/recovery test passes. | Published v0.1.5 asset metadata fetched only, not binary; ChatGPT 2026-12-24; signing key custody, existing release authenticity and runtime updater settings unverified. |
| IDCARD-CI-001 / High / high / SSDF PO.5, PS.1, PS.2; Scorecard Token-Permissions | Existing issue #14: workflow L3–12 grants contents:write at workflow scope to general build; publishing is only tag-gated L101–112. L38–39 installs dependencies in same job, L46 interpolates ref into PowerShell script instead of step environment. Checkout credentials disabled and actions pinned (positive). Affects source/release integrity; effective token permissions may be reduced by GitHub event/repository policy. | P0: preserve #14; default contents:read, separate tag-only verified publishing job with minimal write, immutable artifacts, strict SemVer allowlist passed via environment (no shell interpolation), validate changelog/manifest metadata; protect release refs and require independent review. Dependency: SUPPLY-001, approved release policy. | OPEN; branch/PR runs cannot write or publish, hostile/non-SemVer refs rejected before execution, verified tag can publish only exact tested artifacts, action pins and effective protected refs independently evidenced. | Issue #14 OPEN and current workflow unchanged in inspected area; ChatGPT 2026-12-24; token policy and protection settings NOT ASSESSED. |
| IDCARD-SUPPLY-001 / Medium / high / SSDF PW.4, PW.7, PW.8, RV.1; SLSA/Scorecard | package.json L17–23 pins direct versions, no package-lock.json in tree; README L60 and CI L38–39 use npm install with audit disabled; tests/smoke-check.js L6–35, L118–121 check syntax/token patterns, not actual packaged behavior. No evidenced SCA/SAST/secret/license scan, SBOM or independent build reproduction. | P1: commit reviewed lockfile, npm ci, supported SDK/runner metadata and curated dependency update process, SCA/SAST/secret/license checks with risk-based gate, SBOM and provenance; add behavior tests for SEC/FUNC/REL findings and synthetic fixtures. Do not blanket-upgrade Electron or merge Dependabot solely on structural CI. | OPEN; clean Windows checkout locked install and regression/build pass, dependency inventory and dispositioned vulnerabilities/licensing evidence, SBOM and exact-commit artifact lineage; historical and current scan evidence recorded. | Exact-head retrieved successes were Dependabot jobs, not Windows build proof; ChatGPT 2026-12-24; vulnerability state NOT ASSESSED. |
| IDCARD-GOV-001 / Medium / high for missing evidence / SSDF PO.1, PW.4 | package.json L7–8 marks package private/UNLICENSED, README L119–121 license pending; package.json L40,45 bundles assets/fonts; fonts/README L3–9 names provided fonts but tree contains no license files or redistribution authorization. Affects release distribution and brand assets. | P1: inventory licenses/permissions for each bundled asset/font and runtime dependency; obtain explicit authorized distribution scope or substitute compatible licensed assets after approval, include required attribution and restrict internal/package distribution appropriately. Dependency: business/data owner and rights holder evidence. | OPEN; approved license/permission record per asset, required notices packaged; no unapproved redistribution; validation of typography/layout after any substitution. | Metadata/readme/tree only, binary rights not adjudicated; ChatGPT 2026-12-24; ownership/permission NOT ASSESSED. |

### Milestones and release gates

| Phase | Tasks / dependencies | Owner | Status | Acceptance gate |
|---|---|---|---|---|
| P0 safety | SEC-001/002/003, FUNC-001, CI-001, REL-001 (requires SUPPLY-001 and signing decisions) | Unassigned | OPEN | No untrusted IPC, unsafe export, cross-employee persistence or unverified update; scoped release permissions |
| P1 reproducibility and product quality | SEC-004, FUNC-002, SUPPLY-001, GOV-001 | Unassigned | OPEN | Locked clean Windows build, bounded image tests, licensed assets, exact print/export acceptance |
| P2 staged release | P0/P1, approved signing custody and synthetic Windows/printer fixtures | Unassigned | BLOCKED | All High release blockers closed with evidence; exact tested installer/portable/updater metadata verified, staged update/reinstall and rollback rehearsal |
| P3 HROne | P2, separately approved PRD, API authorization and privacy design | Unassigned | NOT ASSESSED | Threat model and contract tests, no live HR credentials or employee data in repository |

Test strategy: unit tests for filename/payload/schema/validation, renderer tests for literal status and data isolation, packaged Electron integration tests for IPC/cancellation/navigation/print, Windows resource/ACL and update-signature negative tests, synthetic visual and physical print acceptance. Structural smoke and action-pin tests remain useful but do not replace these tests. Add least-privilege CI, reproducible lockfile build, static/secret/SCA/license checks and proportionate SBOM/artifact provenance; signed Windows release and version agreement per VERSIONING. Record exact commit, artifact hashes, commands/results and reviewer/date for closure. No server or database in Phase 1; container/IaC and server backup/restore gates N/A; local templates/exports and print spool recovery/retention require policy and isolated rehearsal. Deployment: only approved workstation group, least privileges, tested installer, restricted output folder and explicit privacy rules. Rollback: retain previously qualified signed package, test rollback on isolated profile without overwriting employee records; no automatic deletion or irreversible migration. Observability: sanitized error categories and update/version outcome, no employee names/photos/addresses/blood group or secrets in logs; document supported troubleshooting and incident escalation to assigned owner. No new network service or live HR integration approved.

### References

- [Electron security recommendations](https://www.electronjs.org/docs/latest/tutorial/security/)
- [NIST SSDF SP 800-218 v1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
- CWE classifications as applicable: [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-73](https://cwe.mitre.org/data/definitions/73.html), [CWE-922](https://cwe.mitre.org/data/definitions/922.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-494](https://cwe.mitre.org/data/definitions/494.html).

### Review history

- 2026-12-14: IDCARD-SEC-001 identified, linked issue #24, OPEN; no fix claimed.
- 2026-12-24: Current main static review rechecked #24 and existing CI issue #14; incorporated both into the single canonical tracker and identified eight additional distinct remediation tasks. No binaries, Windows device, printer, Git history, secrets scan, branch protection or live release/update behavior verified. No code/production changes or security closure. Future cycles must recheck these IDs and update the same rows; no duplicate register.


### Lifecycle script review — 2026-12-25

IDCARD-SEC-002 updater-renderer subset FIXED—UNVERIFIED: remote version and error/status strings are now DOM text nodes, not HTML; reset clears stale downloaded-state flag. Acceptance: hostile synthetic version/error strings display literally, stale failed-install state resets; packaged Windows test/signature verification and app.js HTML/CSP remediation remain OPEN. JavaScript parse passed in isolated tool runtime; CI pending. Reviewer: ChatGPT, 2026-12-25.

- Exact-commit verification: CI #139 https://github.com/binesheb/id-card-generator/actions/runs/51782420824 passed source smoke, Windows installer/portable build, output verification. Isolated mocked renderer event fixture passed literal hostile markup and stale state reset; updater-renderer subset tested, overall IDCARD-SEC-002 remains OPEN because app.js/CSP and packaged runtime are unverified. No release or install.


### 2026-12-28 — native export and status fixes

- IDCARD-SEC-002 partial: shared `setReady` status now creates a fixed span and a literal text node, removing the dynamic status HTML sink used by export and template actions. Synthetic status containing markup must remain text. CSP and isolated print path are still OPEN.
- IDCARD-FUNC-001/R02: the renderer passed two arguments to `saveJpgs`, while the preload bridge forwards a single payload and the main process expects `{directory,files}`. The renderer now supplies that object. Cancelling native export or a native export failure returns without a browser download; browser-only export remains unchanged. Synthetic VM regression covers arguments, cancel/error behavior, and browser mode. Main-owned output capabilities, no-overwrite, filename/size validation, employee-data retention, packaged Windows and physical print acceptance remain OPEN. No production employee data, update install, or printer was used.

## IDCARD-FUNC-002A — shared pre-output validation (2027-01-01)

Exact source `b5692b7aab3037744700056aaf3a864cefe796e3` enforces the existing employee Name, Designation and Code requirements and matching positive integer front/rear artwork dimensions in Generate, JPG export and Print. Missing/invalid input stops before rendering for output, encoding, native directory selection, downloads or print-window opening; preview remains available for inspection. The artwork status now reports mismatched or invalid dimensions without claiming readiness. Existing approved field requirements, default geometry, encoder, print pipeline and storage behavior are otherwise unchanged.

[Windows Build 53045392125](https://github.com/binesheb/id-card-generator/actions/runs/53045392125) passed syntax, structural checks, synthetic VM tests (32 invalid-output checks: eight fixtures across Generate, desktop export, browser export and Print), valid generation and print dispatch, native cancellation/error/no fallback, two-file browser fallback, and Windows installer/portable packaging and output/hash verification. Tagged publisher skipped, no release. IDCARD-FUNC-002 remains partially implemented: DPI metadata/actual print calibration, true packaged UI/IPC/physical printer acceptance, main-owned directory permission and safe file writes, template/privacy and signing gates remain open. No real employee data, printer, installation or deployment was used.

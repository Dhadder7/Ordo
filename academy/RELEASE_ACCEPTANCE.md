# ORDO Academy 1.0-rc.1 — release acceptance
Status: unpublished release candidate. Do not merge or deploy without the owner's explicit approval.
## Scope
349 core learning items; 11 sections; local browser storage and JSON backup; seven manual ChatGPT prompts; fictional Army exercises; automotive part illustrations, links and manual price comparison. No backend, credentials, live Army access, or paid dependencies.
## Acceptance gates
- [x] Source syntax and curriculum checks on prior version; rerun check.mjs on candidate.
- [ ] Hosted HTTPS smoke test: all sections, daily 3/4/3, progress persists after reload.
- [ ] Export a fictional backup, import it, confirm counts; invalid backup must preserve prior progress.
- [ ] iPhone Safari: open Academy URL, Share > Add to Home Screen, verify dedicated compass icon and standalone launch.
- [ ] Reopen online after service worker activation, then test offline quiz, navigation, progress and reconnection. External references require internet.
- [ ] Test actual German speech, metronome and clipboard on iPhone.
- [ ] Confirm configured external app links in authorized sessions; only Library and Film Index preconfigured.
- [ ] Verify production ORDO routines and prior apps unchanged.
## Exclusions
No integrated AI/free-text semantic grading, live retailer prices, guaranteed fitment or complete repair manual diagrams, real Army interface access or qualification, full coverage of user-owned martial arts texts, secure cross-device synchronization or encrypted storage. No sensitive personal, financial, health, Soldier or controlled information. Backups are unencrypted.
## Controlled release
Review exact branch diff against main. Back up existing Academy progress first. Merge only approved Academy files and existing dashboard link after authorization; confirm Pages build and smoke test the deployed site. Roll back with a reviewed revert of the release changes if needed; do not reset unrelated history or delete user storage. No production action taken in this candidate.

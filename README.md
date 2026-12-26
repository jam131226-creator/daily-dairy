# Daily Diary — Slate & Navy Enterprise Edition (v3)

## Install / اپڈیٹ کرنے کا طریقہ

1. Existing website سے Settings → Backup → Download JSON کے ذریعے **اصل ڈیٹا کا مکمل بیک اپ** لیں۔
2. موجودہ `index.html`, `style.css`, `app.js` کی بھی الگ copy رکھیں۔ تمام پرانی browser tabs بند کریں تاکہ پرانا sync code دوبارہ write نہ کرے۔
3. ZIP کو اسی project folder میں **Extract Here** کریں اور تینوں فائلیں Replace کریں۔
4. اسی website/origin پر کھولیں (localStorage ایک مخصوص origin سے منسلک ہوتا ہے)۔ Hard refresh: Ctrl+F5۔
5. Cloud synced دیکھیں۔ کسی فرضی یا غیرضروری test task/heading سے add/edit/delete، reload اور دوسری test device پر sync کی تصدیق کریں۔ اصل ریکارڈ پر پہلا تجربہ نہ کریں۔
6. اگر cloud sync unavailable دکھائی دے تو Settings میں Retry sync دیکھیں۔ JSON backup دستیاب رکھیں۔ Production Firebase rules/read-write permissions کی تصدیق کریں۔

## What changed

- Professional dark navy sidebar, compact controls, responsive dashboard, app-like mobile navigation, light/dark theme, English action buttons and Urdu data content.
- All seven original pages kept: Daily Diary, Search, Workload, Routines, Follow-ups, Reports, Settings.
- Tasks & headings are the master order for workload; keyboard/mobile move controls, alphabetical sorting, edit/delete and accessible confirmation.
- A deleted task/heading leaves historical diary records and their time snapshots intact, removes active planning metrics and disables linked routine definitions. Re-adding a similarly named heading does not silently change archived records. Explicitly deleting a diary entry still removes that entry from reports.
- A current active task uses its canonical saved standard time, classification and recurrence across diary, workload and reports. Changing that standard updates linked non-archived records (including older dates). Archived records keep the measurement at archival time.
- Added missing platform selector, task+heading report filter, heading-level monthly workload totals, daily/completed estimated time, independent workload export, CSV fallback and consistent time-study preservation.
- Routines retain the original manual scheduling behavior; they do not generate automatic daily entries.
- Original Firebase project configuration and `dailyDiary` path retained; local storage key `wt1` preserved.

## Calculation policy

- Estimated logged minutes = entry quantity × task/heading standard minutes.
- Actual diary minutes = each diary entry's separately logged elapsed time. It is not used to overwrite the workload standard.
- Reporting extra/minus minutes = actual diary minutes − estimated workload minutes.
- Completed estimated minutes = the same calculation only on completed entries.
- Monthly target = standard minutes × expected frequency × monthly multiplier.
  - Daily: 22 working days (existing convention)
  - Weekly: 4.33 weeks (existing convention)
  - Monthly: 1
  - Yearly: 1/12
- Capacity = chosen monthly hours × 60. Capacity setting is a common monthly target, not yet a month-specific capacity history. Zero capacity is retained and utilization is shown as N/A.
- Monthly workload actual/heading/classification totals include only the selected month's records, including archived records. Monthly projections use current active settings; these are not historical plan snapshots.
- Observed time-study value is separate from the logged estimate. This project does not have a running timer or clock-in/clock-out data. The calculated estimate should not be described as measured actual elapsed time.

## Synchronization and recovery

The prior union-style sync could reinsert deleted headings. v3 uses an acknowledged baseline, a three-way merge and a Firebase transaction; keyed lists honor removals, and unrelated additions are retained where a baseline exists. Concurrent edits to the same scalar field prefer the pending local edit; a concurrent list deletion wins. RTDB's omitted empty arrays are recognized using schemaVersion 3. During the first migration, if there are pending legacy edits but no reliable v3 baseline, the local pending state is authoritative; a pre-upgrade cloud recovery snapshot is kept locally.

Settings → Backup includes JSON backup/restore, last synced backup, previous local backup and previous cloud backup (when available). Local backups are not a substitute for a downloaded backup. Old app tabs should be closed before replacing the files.

## Verification

| Check | Result |
|---|---|
| JavaScript syntax (node --check app.js) | PASS |
| Node regression suite (7 tests) | PASS |
| All seven pages render in local Chromium | PASS |
| Browser page widths 360, 390, 768, 1024, 1440 px; light/dark checks | PASS |
| Add diary entry; quantity × standard, correct monthly totals | PASS |
| Edit measurement while retaining evidence and observed minutes | PASS |
| Delete heading/task; preserve previous entry/time; reload | PASS |
| Simulated offline deletion + unrelated remote addition | PASS |
| Simulated RTDB empty collection / zero-capacity reload | PASS |
| Re-add deleted heading without altering archived time | PASS |
| Task/heading filtering and export data reconciliation | PASS |
| Rename and reorder task → corresponding metrics | PASS |
| Workload workbook content with mocked XLSX API | PASS |
| CSV fallback browser download | PASS |
| Uncaught browser errors in tested paths | None |

Run the portable model tests from the project directory:

```sh
node --check app.js
node --test tests/workload.test.cjs
```

**Limits:** The Firebase and XLSX CDN scripts were not connected to live services during testing. Firebase was simulated without modifying production data; XLSX workbook structure was tested using a mock, and the CSV fallback was actually downloaded. Live Firebase rules/authentication, production multi-device sync, the actual Excel file generated by the external library, print output on your printer, and network-loaded Urdu typeface should be checked after deployment. Existing Firebase authorization configuration was not modified or audited.


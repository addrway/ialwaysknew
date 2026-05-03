# Mega Millions Arithmetic Intelligence Engine

## Run locally
Open `index.html` directly in a modern browser, or serve folder:

```bash
cd mega-millions-arithmetic-engine
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Uploading data
Use **Upload Data** tab with drag/drop or browse for:
- CSV
- XLSX / XLS (first sheet is used)
- PDF (text-extraction heuristic)

Preview + validation report is shown before confirm.

## Expected normalized format
`date,n1,n2,n3,n4,n5,mega`

Validation:
- valid date
- `n1..n5` range `1..70`
- `mega` range `1..25`
- no duplicate white balls
- white balls sorted ascending

## Browser requirements
- ES modules support
- `localStorage`
- internet access for Chart.js / SheetJS / PDF.js CDNs

## Known PDF limitations
PDF extraction depends on extractable text layout. Scanned/image-only PDFs will not parse reliably; invalid rows are surfaced for manual cleaning.

## Disclaimer
This is for educational probability research only. It does not predict or guarantee lottery outcomes.

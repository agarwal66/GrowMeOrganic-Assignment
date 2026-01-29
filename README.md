# React Artwork Table

React + TypeScript application that displays artwork data from the Art Institute of Chicago API using PrimeReact DataTable with server-side pagination and persistent row selection.

## Features
- PrimeReact DataTable with required fields
- Server-side pagination (fetch per page)
- Row selection with checkboxes (single + select all on page)
- Custom selection overlay to select N rows on the current page
- Persistent selection across pages using stored IDs only (no prefetching)

## API
- `https://api.artic.edu/api/v1/artworks?page=1`

## Tech Stack
- Vite + React + TypeScript
- PrimeReact + PrimeIcons

## Setup
```bash
npm install
npm install primereact primeicons
npm install -D @types/react @types/react-dom
```

## Run
```bash
npm run dev
```

## Build
```bash
npm run build
```

## Notes (Requirement Compliance)
- Data is fetched per page using the API.
- Only selected row IDs are stored for persistence across pages.
- No prefetching or storing rows from other pages.

## Project Structure
```
src/
  components/
    ArtTable.tsx
    CustomSelectionPanel.tsx
  services/
    api.ts
  types/
    artwork.ts
  app.tsx
  main.tsx
```

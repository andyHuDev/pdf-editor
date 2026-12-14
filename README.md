# PDF Editor (Vanilla JS)

A lightweight, zero-build browser-based PDF editor built with pure HTML, CSS, and JavaScript, using **PDF.js** for rendering and **pdf-lib** for exporting annotated PDFs.

## Features
- **Local PDF Viewing**: Open any local PDF file with high-DPI (`devicePixelRatio`) canvas rendering.
- **Navigation & Zoom**: Page-by-page navigation (`Prev` / `Next`) and zoom controls (`50%` – `250%`).
- **Annotations**:
  - **Text**: Click anywhere on a page to place text annotations.
  - **Highlight**: Click and drag to highlight regions.
  - **Signature**: Draw a signature in the modal pad and insert it onto the page.
- **Select & Drag**: Reposition text and signature overlays directly on the page.
- **Undo & Export**: Undo recent annotations per page and export a new `-edited.pdf` file with all edits embedded.

## Architecture & Key Concepts
1. **Dual-Canvas Layering**:
   - `#pdfCanvas` renders the PDF page via `PDF.js`.
   - `#overlayCanvas` sits directly on top for interactive drawing, dragging, and live previews without re-rendering the underlying PDF page on every mouse event.
2. **Normalized Coordinates (`0..1`)**:
   - Annotations are stored as normalized ratios (`x`, `y`, `w`, `h` between `0` and `1`) relative to page dimensions, so they stay aligned across zoom levels.
3. **Canvas vs. PDF Coordinate Mapping**:
   - HTML Canvas uses a **top-left** origin (`y` increases downward).
   - PDF uses a **bottom-left** origin (`y` increases upward).
   - On export, coordinates are converted via: `pdfY = pageHeight - (y * pageHeight) - elementHeight`.

## Running Locally
Simply open `index.html` in any modern browser, or serve the folder with any static server:
```bash
npx serve .
```

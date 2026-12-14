pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

const state = {
  pdfDoc: null,
  currentPage: 1,
  scale: 1.25,
};

const fileInput = document.getElementById("fileInput");
const fileNameEl = document.getElementById("fileName");
const emptyState = document.getElementById("emptyState");
const canvasWrapper = document.getElementById("canvasWrapper");
const pdfCanvas = document.getElementById("pdfCanvas");
const ctx = pdfCanvas.getContext("2d");

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  fileNameEl.textContent = file.name;
  const arrayBuffer = await file.arrayBuffer();
  state.pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  state.currentPage = 1;

  emptyState.classList.add("hidden");
  canvasWrapper.classList.remove("hidden");

  await renderPage(state.currentPage);
});

async function renderPage(pageNumber) {
  if (!state.pdfDoc) return;

  const page = await state.pdfDoc.getPage(pageNumber);
  const viewport = page.getViewport({ scale: state.scale });
  const dpr = window.devicePixelRatio || 1;

  pdfCanvas.width = Math.floor(viewport.width * dpr);
  pdfCanvas.height = Math.floor(viewport.height * dpr);
  pdfCanvas.style.width = `${viewport.width}px`;
  pdfCanvas.style.height = `${viewport.height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  await page.render({
    canvasContext: ctx,
    viewport,
  }).promise;
}

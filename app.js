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

const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageInfoEl = document.getElementById("pageInfo");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomInfoEl = document.getElementById("zoomInfo");

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  fileNameEl.textContent = file.name;
  const arrayBuffer = await file.arrayBuffer();
  state.pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  state.currentPage = 1;

  emptyState.classList.add("hidden");
  canvasWrapper.classList.remove("hidden");

  updateControls();
  await renderPage(state.currentPage);
});

prevPageBtn.addEventListener("click", async () => {
  if (!state.pdfDoc || state.currentPage <= 1) return;
  state.currentPage -= 1;
  updateControls();
  await renderPage(state.currentPage);
});

nextPageBtn.addEventListener("click", async () => {
  if (!state.pdfDoc || state.currentPage >= state.pdfDoc.numPages) return;
  state.currentPage += 1;
  updateControls();
  await renderPage(state.currentPage);
});

zoomOutBtn.addEventListener("click", async () => {
  if (!state.pdfDoc) return;
  state.scale = Math.max(0.5, +(state.scale - 0.25).toFixed(2));
  updateControls();
  await renderPage(state.currentPage);
});

zoomInBtn.addEventListener("click", async () => {
  if (!state.pdfDoc) return;
  state.scale = Math.min(2.5, +(state.scale + 0.25).toFixed(2));
  updateControls();
  await renderPage(state.currentPage);
});

function updateControls() {
  const hasDoc = Boolean(state.pdfDoc);
  const total = hasDoc ? state.pdfDoc.numPages : 0;

  pageInfoEl.textContent = hasDoc ? `${state.currentPage} / ${total}` : "0 / 0";
  zoomInfoEl.textContent = `${Math.round(state.scale * 100)}%`;

  prevPageBtn.disabled = !hasDoc || state.currentPage <= 1;
  nextPageBtn.disabled = !hasDoc || state.currentPage >= total;
  zoomOutBtn.disabled = !hasDoc || state.scale <= 0.5;
  zoomInBtn.disabled = !hasDoc || state.scale >= 2.5;
}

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

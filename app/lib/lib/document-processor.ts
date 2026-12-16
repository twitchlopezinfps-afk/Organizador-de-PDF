
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import { createWorker } from "tesseract.js";

import { analyzePage, OrganizedPage } from "./document-organizer";

GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs`;

export async function processPDF(
  file: File,
  onProgress?: (current: number, total: number) => void
): Promise<OrganizedPage[]> {
  const buffer = await file.arrayBuffer();

  const pdf = await getDocument({
    data: new Uint8Array(buffer),
  }).promise;

  const worker = await createWorker("por");
  const pages: OrganizedPage[] = [];

  try {
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent();

      let text = textContent.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");

      if (text.trim().length < 20) {
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Não foi possível preparar a página para OCR.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({
          canvas: canvas as HTMLCanvasElement,
          canvasContext: context,
          viewport,
        }).promise;

        const result = await worker.recognize(canvas);
        text = result.data.text;

        canvas.width = 0;
        canvas.height = 0;
      }

      pages.push(analyzePage(pageNumber, text));
      onProgress?.(pageNumber, pdf.numPages);
    }

    return pages;
  } finally {
    await worker.terminate();
    await pdf.destroy();
  }
}

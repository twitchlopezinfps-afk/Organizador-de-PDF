
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { normalizeName, DocumentCategory } from "./document-organizer";

export interface ExportDocument {
  person: string;
  category: DocumentCategory;
  pageNumbers: number[];
  documentName?: string;
}

export async function exportOrganizedPDF(
  originalFile: File,
  documents: ExportDocument[]
): Promise<Blob> {
  const originalBytes = await originalFile.arrayBuffer();
  const sourcePDF = await PDFDocument.load(originalBytes);
  const zip = new JSZip();

  for (const document of documents) {
    if (document.pageNumbers.length === 0) continue;

    const newPDF = await PDFDocument.create();

    const validIndexes = document.pageNumbers
      .map((page) => page - 1)
      .filter((index) => index >= 0 && index < sourcePDF.getPageCount());

    if (validIndexes.length === 0) continue;

    const copiedPages = await newPDF.copyPages(sourcePDF, validIndexes);

    copiedPages.forEach((page) => newPDF.addPage(page));

    const person = normalizeName(document.person);
    const category = document.category;
    const label = normalizeName(
      document.documentName || category
    );

    const filename = `${label}-${person}.pdf`;

    const folder = zip.folder(`${person}/${category}`);

    if (!folder) continue;

    folder.file(filename, await newPDF.save());
  }

  return await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

export function downloadZIP(blob: Blob, filename = "ORGANIZA-DOC.zip") {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

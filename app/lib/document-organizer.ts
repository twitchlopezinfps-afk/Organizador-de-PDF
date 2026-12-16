
export const CATEGORIES = [
  "ADMISSAO",
  "ADVERTENCIA-SUSPENSAO",
  "ATESTADOS",
  "CURSOS",
  "DOCUMENTOS",
  "FOLHA-DE-PONTO",
  "PAGAMENTOS",
] as const;

export type DocumentCategory = (typeof CATEGORIES)[number];

export interface OrganizedPage {
  pageNumber: number;
  text: string;
  person: string;
  category: DocumentCategory;
}

export function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function identifyCategory(text: string): DocumentCategory {
  const content = text.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();

  if (/ADVERTENCIA|SUSPENSAO/.test(content)) {
    return "ADVERTENCIA-SUSPENSAO";
  }

  if (/ATESTADO|ATESTADOS|DECLARACAO MEDICA/.test(content)) {
    return "ATESTADOS";
  }

  if (/FOLHA DE PONTO|CARTAO DE PONTO|REGISTRO DE PONTO/.test(content)) {
    return "FOLHA-DE-PONTO";
  }

  if (/HOLERITE|CONTRACHEQUE|RECIBO DE PAGAMENTO|FOLHA DE PAGAMENTO/.test(content)) {
    return "PAGAMENTOS";
  }

  if (/ADMISSAO|CONTRATO DE TRABALHO|FICHA DE REGISTRO/.test(content)) {
    return "ADMISSAO";
  }

  if (/CERTIFICADO|CURSO|CAPACITACAO|TREINAMENTO/.test(content)) {
    return "CURSOS";
  }

  return "DOCUMENTOS";
}

export function identifyPerson(text: string): string | null {
  const patterns = [
    /NOME\s*(?:COMPLETO)?\s*[:\-]\s*([A-ZÀ-Ú][A-ZÀ-Ú\s]{4,60})/i,
    /FUNCIONARIO\s*[:\-]\s*([A-ZÀ-Ú][A-ZÀ-Ú\s]{4,60})/i,
    /COLABORADOR\s*[:\-]\s*([A-ZÀ-Ú][A-ZÀ-Ú\s]{4,60})/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match?.[1]) {
      const name = normalizeName(match[1].trim());

      if (name.length >= 5) return name;
    }
  }

  return null;
}

export function analyzePage(
  pageNumber: number,
  text: string
): OrganizedPage {
  return {
    pageNumber,
    text,
    person: identifyPerson(text) ?? "REVISAO-MANUAL",
    category: identifyCategory(text),
  };
}

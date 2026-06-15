import { ALL_BOM_COLUMNS } from "@/lib/bom/constants";
import type { BomColumnKey, BomLineItem } from "@/types/bom";

function escapeCsv(value: string | number): string {
  const str = String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function rowsToCsv(
  rows: BomLineItem[],
  visibleKeys: BomColumnKey[]
): string {
  const columns = ALL_BOM_COLUMNS.filter((c) => visibleKeys.includes(c.key));
  const header = columns.map((c) => escapeCsv(c.label)).join(",");
  const body = rows
    .map((row) =>
      columns
        .map((col) => escapeCsv(row[col.key] as string | number))
        .join(",")
    )
    .join("\n");
  return `${header}\n${body}`;
}

export function exportTeklaEpmExcel(rows: BomLineItem[]) {
  const teklaHeader =
    "Main,Category,Piece Mark,Quantity,Profile,Length,Grade,Weight (lb),Status,Sequence\n";
  const teklaBody = rows
    .map((r) =>
      [
        r.main,
        r.category,
        r.piecemark,
        r.qty,
        r.section,
        r.length,
        r.grade,
        Math.round(r.weight * 2000),
        r.status,
        r.sequence,
      ]
        .map(escapeCsv)
        .join(",")
    )
    .join("\n");
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(
    `tekla-epm-bom-${stamp}.csv`,
    teklaHeader + teklaBody,
    "text/csv;charset=utf-8"
  );
}

export function exportBillOfMaterial(
  rows: BomLineItem[],
  visibleKeys: BomColumnKey[]
) {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(
    `bill-of-material-${stamp}.csv`,
    rowsToCsv(rows, visibleKeys),
    "text/csv;charset=utf-8"
  );
}

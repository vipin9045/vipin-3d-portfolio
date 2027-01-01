import { readSheet } from "read-excel-file/browser";
const requiredColumns = [
  "ShipmentId",
  "LatestShipmentStatus",
  "HubName",
  "AgentName",
  "CustomerPromiseDate",
  "ParentHub",
];

export async function importExcel(file) {
  const rows = await readSheet(file);

  if (rows.length === 0) {
    throw new Error("Excel file is completely empty.");
  }
  const headers = rows[0].map((value) => String(value ?? "").trim());

  const missingColumns = requiredColumns.filter(
    (column) => !headers.includes(column),
  );

  if (missingColumns.length > 0) {
    throw new Error("Missing columns: " + missingColumns.join(", "));
  }

  const records = rows
    .slice(1)
    .filter((row) => row.some((value) => value !== null && value !== ""))
    .map((row) =>
      Object.fromEntries(
        requiredColumns.map((column) => [column, row[headers.indexOf(column)]]),
      ),
    );

  return records;
}

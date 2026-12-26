import Papa from "papaparse";
import type { CsvData } from "@/types";

export const papaPa = (source: File | string, onSuccess: (rows: CsvData[]) => void, onError: (msg: string) => void) => {
  const base = {
    // tentukan sendiri key, file khusus tanpa header
    header: false,
    // lewati baris kosong
    skipEmptyLines: true,

    complete: (results: Papa.ParseResult<string[]>) => {
      const rows = results.data.filter((row) => row.length > 0);

      if (results.errors.length > 0 || rows.length === 0) {
        onError("Invalid CSV File - content is corrupted or empty");
        return;
      }

      // simpan data hasil parsing
      const inputObjects: CsvData[] = [];

      for (const row of rows) {
        const sku = String(row[0] ?? "").trim();
        const upc = String(row[1] ?? "").trim();
        const name = String(row[2] ?? "").trim();
        const soh = Number(row[3]);
        const actualCount = Number(row[4]);
        const variance = Number(row[5]);
        if (row.length !== 6 || !sku || !upc || !name || row[3] === "" || row[4] === "" || row[5] === "" || !Number.isFinite(soh) || !Number.isFinite(actualCount) || !Number.isFinite(variance)) {
          onError("Invalid CSV - expected columns: sku, upc, name, soh, actualCount, variance");
          return;
        }
        inputObjects.push({ sku, upc, name, soh, actualCount, variance });
      }
      onSuccess(inputObjects);
    },
    error: () => onError("Invalid CSV file - file could not be read"),
  };

  if (typeof source === "string") {
    // kalau masukin url untuk file demo
    Papa.parse<string[]>(source, { ...base, download: true });
  } else {
    // kalau masukin file dari dropzone / input
    Papa.parse<string[]>(source, base);
  }
};

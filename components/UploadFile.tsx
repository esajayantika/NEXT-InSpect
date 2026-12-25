"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Papa from "papaparse";
import type { CsvData } from "../types";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from "@/components/ui/pagination";

type DataInputProps = {
  onadd: (items: CsvData[]) => void;
  onReset: () => void;
};

const UploadFile = ({ onadd, onReset }: DataInputProps) => {
  const [parsedData, setParsedData] = useState<CsvData[] | null>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 100;

  // fungsi reset inputan sebelum masukin data baru
  const handleReset = () => {
    setParsedData(null);
    setFileName("");
    setError("");
    onReset();
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      // hanya ambil file pertama / mencegah upload multiple file
      const file = acceptedFiles[0];
      if (!file) return;

      setFileName(file.name);
      // reset data jika sebelumnya ada upload
      setParsedData(null);

      setError("");

      // olah file yang diupload dengan papaparse
      Papa.parse<string[]>(file, {
        // tentukan sendiri key, file khusus tanpa header
        header: false,
        // lewati baris kosong
        skipEmptyLines: true,

        complete: (results) => {
          const rows = results.data.filter((row) => row.length > 0);

          if (results.errors.length > 0 || rows.length === 0) {
            setError("Invalid CSV File - content is corrupted or empty");
            setParsedData(null);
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
              setError("Invalid CSV - expected columns: sku, upc, name, soh, actualCount, variance");
              setParsedData(null);
              return;
            }
            inputObjects.push({ sku, upc, name, soh, actualCount, variance });
          }
          setParsedData(inputObjects);
          onadd(inputObjects);
        },
        error: () => {
          setError("Invalid CSV file - file could not be read");
          setParsedData(null);
        },
      });
    },
    [onadd],
  );

  const { getRootProps, getInputProps, open, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    multiple: false,
    maxFiles: 1,
    noClick: true,
  });

  // pagination page
  const startIndex = (currentPage - 1) * pageSize;

  const paginatedData = (parsedData ?? []).slice(startIndex, startIndex + pageSize);

  const totalPages = Math.ceil((parsedData ?? []).length / pageSize);

  // elipsis, pembatasan urutan tampilan halaman sisanya yang jauh tampilin ....
  const pageItems = () => {
    const items: (number | "ellipsis")[] = [];
    for (let i = 1; i <= totalPages; i++) {
      const nearCurrent = Math.abs(i - currentPage) <= 1;
      const edge = i === 1 || i === totalPages;
      if (edge || nearCurrent) items.push(i);
      else if (items[items.length - 1] !== "ellipsis") items.push("ellipsis");
    }
    return items;
  };

  return (
    <>
      <div>
        <div className="text-label-nav text-control-fg font-bold">DATA RESOURCE</div>
        <h1>Stock Count Data</h1>
        <div className="text-body-m">Import your final stock count CSV to review and validate.</div>
      </div>
      <div className="flex flex-col w-full bg-surface p-4 rounded-lg">
        <h4>Import CSV</h4>
        <div className="text-body-s">Use final data that will be inspected in this batch</div>
        <div className="flex flex-col lg:flex-row gap-4 items-stretch">
          <div
            {...getRootProps({
              className: `dropzone ${isDragActive ? "dropzone-active" : ""} flex flex-col min-h-48 w-full mt-2 bg-surface-selected p-10 items-center justify-center cursor-pointer border-2 border-dashed rounded-md border-primary-200`,
            })}
          >
            <input {...getInputProps()} />
            {isDragActive ? (
              <p className="text-table-cell">Drop your file here...</p>
            ) : (
              <div className="flex flex-col items-center">
                <i className="bi bi-upload text-2xl"></i>
                <h5>Drag & drop file here...</h5>
                <p className="text-table-cell">or choose files from your device</p>
              </div>
            )}
            <Button variant={"default"} size={"lg"} className={"mt-1"} onClick={open}>
              Browse
            </Button>
          </div>
          <div className="flex flex-col min-h-10 mt-2 p-5 border border-primary-200 rounded-2xl">
            <div className="gap-2 text-left">
              <h6>Document Format</h6>
              <p className="text-label-field font-bold">File Type</p>
              <p className="text-badge">CSV</p>
              <p className="text-label-field font-bold">Required Column</p>
              <p className="text-badge">SKU, UPC, Name, SOH, Actual, Variance</p>
            </div>
            <Button className="mt-2" variant={"destructive"} size={"xl"} onClick={handleReset}>
              <i className="bi bi-arrow-counterclockwise"></i>
              Reset
            </Button>
          </div>
        </div>
        {fileName && !error && (
          <Alert variant={"success"} className="mt-2">
            Imported File: {fileName}
          </Alert>
        )}
        {error && (
          <Alert variant={"destructive"} className="mt-2">
            {error}
          </Alert>
        )}
      </div>

      <div className="flex flex-col w-full bg-surface p-4 rounded-lg">
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col">
            <h4>Imported Data</h4>
            <p className="text-body-s">Preview source data before generating the report</p>
          </div>
          <div className="text-action bg-surface-selected p-2 border rounded-2xl">
            <p className="text-badge">{parsedData?.length} Rows</p>
          </div>
        </div>
        <div className="w-full overflow-hidden rounded-md border">
          <Table className="w-full min-w-150 lg:min-w-0 lg:table-fixed" containerClassName="max-h-90 overflow-auto">
            <TableHeader className="sticky top-0 z-10 bg-background">
              <TableRow>
                <TableHead className="lg:w-[15%]">SKU</TableHead>
                <TableHead className="lg:w-[15%]">UPC</TableHead>
                <TableHead className="lg:w-[37%]">Name</TableHead>
                <TableHead className="text-center lg:w-[8%]">SOH</TableHead>
                <TableHead className="text-center lg:w-[8%]">Actual</TableHead>
                <TableHead className="text-center lg:w-[8%]">Variance</TableHead>
                <TableHead className="text-center lg:w-[9%]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="p-3">
              {parsedData &&
                paginatedData.map((i, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{i.sku}</TableCell>
                    <TableCell>{i.upc}</TableCell>
                    <TableCell>{i.name}</TableCell>
                    <TableCell className="text-center">{i.soh}</TableCell>
                    <TableCell className="text-center">{i.actualCount}</TableCell>
                    <TableCell className="text-center">{i.variance}</TableCell>
                    <TableCell className="text-center p-3">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 text-green-400 bg-green-50 border rounded-badge text-badge">
                        <i className="bi bi-check2"></i> <span>Imported</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
        {totalPages > 1 && (
          <div className="py-2 items-center justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} />
                </PaginationItem>

                {pageItems().map((item, idx) =>
                  item === "ellipsis" ? (
                    <PaginationItem key={`ellipsis-${idx}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={item}>
                      <PaginationLink isActive={currentPage === item} onClick={() => setCurrentPage(item)}>
                        {item}
                      </PaginationLink>
                    </PaginationItem>
                  ),
                )}

                <PaginationItem>
                  <PaginationNext onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </>
  );
};

export default UploadFile;

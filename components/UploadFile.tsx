import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import Papa from "papaparse";
import type { CsvData } from "../types";

type DataInputProps = {
  onadd: (items: CsvData[]) => void;
  onReset: () => void;
};

const UploadFile = ({ onadd, onReset }: DataInputProps) => {
  const [parsedData, setParsedData] = useState<CsvData[] | null>(null);
  const [fileName, setFileName] = useState("");

  // fungsi reset inputan sebelum masukin data baru
  const handleReset = () => {
    setParsedData(null);
    setFileName("");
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

      // olah file yang diupload dengan papaparse
      Papa.parse<string[]>(file, {
        // tentukan sendiri key, membuat head sendiri
        header: false,
        // lewati baris kosong
        skipEmptyLines: true,

        complete: (results) => {
          // simpan data hasil parsing
          const inputObjects: CsvData[] = results.data.map((row) => ({
            sku: String(row[0] ?? "").trim(),
            name: String(row[1] ?? "").trim(),
            soh: Number(row[2]),
            actualCount: Number(row[3]),
          }));
          console.log("Hasil parsing: ", inputObjects);
          setParsedData(inputObjects);
          onadd(inputObjects);
        },
        error: (error) => {
          console.error("Gagal parsing CSV: ", error);
        },
      });
    },
    [onadd],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    multiple: false,
    maxFiles: 1,
  });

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
        <div {...getRootProps({ className: `dropzone ${isDragActive ? "dropzone-active" : ""} w-full max-w-2xl mx-auto mt-6 bg-surface-selected p-10 text-center cursor-pointer border-2 border-dashed rounded-md border-primary-200` })}>
          <input {...getInputProps()} />
          {isDragActive ? <p>Lepaskan file CSV disini...</p> : <p>Drag & drop file CSV, atau klik area untuk memilih...</p>}
        </div>
        <div className="flex items-center justify-center min-h-10 mt-2">
          <Button type="button" className="w-50 h-12.5 border border-amber-50 rounded-2xl text-surface text-body-m bg-action cursor-pointer hover:bg-primary-500" onClick={handleReset}>
            Reset data
          </Button>
        </div>
      </div>

      {fileName && <p>File dipilih: {fileName}</p>}

      {/* Preview data yang berhasil di parsing */}
      {parsedData && (
        <div style={{ marginTop: "20px" }}>
          <h5>Pratinjau Data: </h5>
          <pre style={{ background: "#f5f5f5", padding: "10px", maxHeight: "200px", overflow: "auto" }}>{JSON.stringify(parsedData, null, 2)}</pre>
        </div>
      )}
    </>
  );
};

export default UploadFile;

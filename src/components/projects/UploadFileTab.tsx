"use client";

import { FileUp, Upload } from "lucide-react";
import { useCallback, useState } from "react";

const MAX_SIZE_MB = 500;
const ACCEPTED_TYPE = ".pdf";

interface UploadFileTabProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

export function UploadFileTab({ file, onFileChange }: UploadFileTabProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = useCallback((f: File) => {
    if (!f.name.toLowerCase().endsWith(".pdf")) {
      return "Only PDF files are supported.";
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      return `File exceeds maximum size of ${MAX_SIZE_MB}MB.`;
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (f: File) => {
      const err = validateFile(f);
      if (err) {
        setError(err);
        onFileChange(null);
      } else {
        setError(null);
        onFileChange(f);
      }
    },
    [validateFile, onFileChange]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile]
  );

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={onDrop}
        className={`relative flex min-h-[220px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors ${
          dragActive
            ? "border-accent bg-accent-light/40"
            : "border-steel-300 bg-steel-50 hover:border-steel-400"
        }`}
      >
        <input
          type="file"
          accept={ACCEPTED_TYPE}
          className="absolute inset-0 cursor-pointer opacity-0"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
          aria-label="Upload PDF file"
        />
        {file ? (
          <>
            <FileUp className="mb-3 h-10 w-10 text-accent" />
            <p className="text-sm font-medium text-steel-800">{file.name}</p>
            <p className="mt-1 text-xs text-steel-500">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </>
        ) : (
          <>
            <Upload className="mb-3 h-10 w-10 text-steel-400" />
            <p className="text-sm font-medium text-steel-700">
              Drag and drop your file here
            </p>
            <p className="mt-1 text-xs text-steel-500">or click to browse</p>
          </>
        )}
        <p className="mt-4 text-xs text-steel-400">
          Max: {MAX_SIZE_MB}MB • {ACCEPTED_TYPE}
        </p>
      </div>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

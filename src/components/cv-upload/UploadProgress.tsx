"use client";

import { XIcon, CheckCircleIcon, AlertCircleIcon } from "@/components/layout/Icons";
import type { FileStatus } from "@/types";

interface UploadProgressProps {
  file: File;
  progress: number;
  status: FileStatus;
  onCancel: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileTypeChip({ name }: { name: string }) {
  const ext = name.split(".").pop()?.toUpperCase() ?? "FILE";
  const isPdf = ext === "PDF";
  return (
    <span
      className={`
        inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider
        ${isPdf ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}
      `}
    >
      {ext}
    </span>
  );
}

export default function UploadProgress({ file, progress, status, onCancel }: UploadProgressProps) {
  const isUploading = status === "uploading";
  const isSuccess = status === "success";
  const isError = status === "error";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* File info row */}
      <div className="flex items-center gap-3">
        {/* File icon */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100">
          <FileTypeChip name={file.name} />
        </div>

        {/* Name + size */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">{formatBytes(file.size)}</p>
        </div>

        {/* Status indicator or cancel button */}
        <div className="shrink-0">
          {isSuccess && (
            <CheckCircleIcon className="h-5 w-5 text-emerald-500" aria-label="Upload successful" />
          )}
          {isError && (
            <AlertCircleIcon className="h-5 w-5 text-red-500" aria-label="Upload failed" />
          )}
          {isUploading && (
            <button
              onClick={onCancel}
              className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Cancel upload"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {(isUploading || isSuccess || isError) && (
        <div className="mt-3 space-y-1.5">
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Upload progress: ${progress}%`}
            className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ease-out ${
                isError
                  ? "bg-red-400"
                  : isSuccess
                  ? "bg-emerald-400"
                  : "bg-brand-500"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-gray-400">
            <span>
              {isSuccess && "Upload complete"}
              {isError && "Upload failed"}
              {isUploading && `Uploading… ${progress}%`}
            </span>
            <span>{isUploading ? `${progress}%` : ""}</span>
          </div>
        </div>
      )}
    </div>
  );
}

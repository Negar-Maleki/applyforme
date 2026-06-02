"use client";

import { useRef, useState, useCallback, DragEvent, ChangeEvent } from "react";
import { UploadCloudIcon } from "@/components/layout/Icons";

const ACCEPTED_TYPES = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];
const MAX_SIZE_MB = 10;

interface DropZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function DropZone({ onFileSelect, disabled = false }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleFile = useCallback((file: File) => {
    onFileSelect(file);
  }, [onFileSelect]);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDraggingOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    // Only clear if leaving the drop zone itself, not a child
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDraggingOver(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (disabled) return;

    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
      // Reset so same file can be re-selected
      e.target.value = "";
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Upload CV — click or drag a PDF or DOCX file here"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && !disabled) inputRef.current?.click(); }}
      className={`
        relative flex flex-col items-center justify-center gap-4
        rounded-2xl border-2 border-dashed px-6 py-14 text-center
        cursor-pointer select-none outline-none
        transition-all duration-150
        focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
        ${disabled
          ? "cursor-not-allowed opacity-60 border-gray-200 bg-gray-50"
          : isDraggingOver
          ? "border-brand-400 bg-brand-50 scale-[1.01]"
          : "border-gray-200 bg-white hover:border-brand-300 hover:bg-brand-50/40"
        }
      `}
    >
      {/* Icon */}
      <div
        className={`
          flex h-14 w-14 items-center justify-center rounded-2xl transition-colors
          ${isDraggingOver ? "bg-brand-100" : "bg-gray-100"}
        `}
      >
        <UploadCloudIcon
          className={`h-7 w-7 transition-colors ${isDraggingOver ? "text-brand-600" : "text-gray-400"}`}
        />
      </div>

      {/* Text */}
      <div className="space-y-1">
        <p className="text-[15px] font-medium text-gray-800">
          {isDraggingOver ? "Drop your file here" : "Drop your CV here"}
        </p>
        <p className="text-sm text-gray-500">
          or{" "}
          <span className="text-brand-600 font-medium underline underline-offset-2 decoration-dotted">
            browse to upload
          </span>
        </p>
      </div>

      {/* Accepted formats */}
      <div className="flex items-center gap-2">
        {["PDF", "DOCX"].map((fmt) => (
          <span
            key={fmt}
            className="inline-flex items-center rounded-md bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-500 uppercase tracking-wide"
          >
            {fmt}
          </span>
        ))}
        <span className="text-xs text-gray-400">·</span>
        <span className="text-xs text-gray-400">Max {MAX_SIZE_MB} MB</span>
      </div>

      {/* Drag overlay ring */}
      {isDraggingOver && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-brand-400 ring-inset" aria-hidden />
      )}

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="file"
        accept={[...ACCEPTED_TYPES, ...ACCEPTED_EXTENSIONS].join(",")}
        className="sr-only"
        onChange={handleInputChange}
        aria-hidden
        tabIndex={-1}
      />
    </div>
  );
}

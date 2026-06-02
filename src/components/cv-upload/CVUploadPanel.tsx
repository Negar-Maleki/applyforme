"use client";

import { useState, useCallback, useRef } from "react";
import DropZone from "./DropZone";
import UploadProgress from "./UploadProgress";
import FileValidationMessage from "./FileValidationMessage";
import RecentCVs from "./RecentCVs";
import EmptyState from "./EmptyState";
import type { UploadState, UploadedCV, FileValidation } from "@/types";

// ─── Validation ──────────────────────────────────────────────────────────────

const ACCEPTED_MIME = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function validateFile(file: File): FileValidation {
  if (!ACCEPTED_MIME.has(file.type)) {
    return {
      valid: false,
      message: `"${file.name}" is not supported. Please upload a PDF or DOCX file.`,
      type: "error",
    };
  }
  if (file.size > MAX_BYTES) {
    return {
      valid: false,
      message: `"${file.name}" is ${(file.size / (1024 * 1024)).toFixed(1)} MB — the maximum is 10 MB.`,
      type: "error",
    };
  }
  return {
    valid: true,
    message: `"${file.name}" is ready to upload.`,
    type: "info",
  };
}

// ─── Seed data ───────────────────────────────────────────────────────────────

const SEED_CVS: UploadedCV[] = [
  {
    id: "1",
    name: "Negar_Skandari_CV_2025.pdf",
    size: 248320,
    type: "pdf",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 30),
    status: "active",
  },
  {
    id: "2",
    name: "Negar_Skandari_CV_Tech.docx",
    size: 182400,
    type: "docx",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 36),
    status: "archived",
  },
];

// ─── Simulated upload ────────────────────────────────────────────────────────

function simulateUpload(
  onProgress: (p: number) => void,
  onDone: () => void
): () => void {
  let cancelled = false;
  let progress = 0;

  const tick = () => {
    if (cancelled) return;
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      onProgress(100);
      setTimeout(onDone, 300);
      return;
    }
    onProgress(Math.floor(progress));
    setTimeout(tick, 200 + Math.random() * 200);
  };

  setTimeout(tick, 200);
  return () => { cancelled = true; };
}

// ─── Component ───────────────────────────────────────────────────────────────

const IDLE_STATE: UploadState = { file: null, progress: 0, status: "idle", validation: null };

export default function CVUploadPanel() {
  const [upload, setUpload] = useState<UploadState>(IDLE_STATE);
  const [cvs, setCVs] = useState<UploadedCV[]>(SEED_CVS);
  const cancelRef = useRef<(() => void) | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    const validation = validateFile(file);

    setUpload({ file, progress: 0, status: "idle", validation });

    if (!validation.valid) return;

    setUpload((prev) => ({ ...prev, status: "uploading", progress: 0 }));

    cancelRef.current = simulateUpload(
      (p) => setUpload((prev) => ({ ...prev, progress: p })),
      () => {
        setUpload((prev) => ({ ...prev, status: "success", progress: 100 }));
        const ext = file.name.split(".").pop()?.toLowerCase();
        const newCV: UploadedCV = {
          id: String(Date.now()),
          name: file.name,
          size: file.size,
          type: ext === "pdf" ? "pdf" : "docx",
          uploadedAt: new Date(),
          status: "active",
        };
        setCVs((prev) => [newCV, ...prev]);
        // Reset upload panel after a short delay
        setTimeout(() => setUpload(IDLE_STATE), 2500);
      }
    );
  }, []);

  const handleCancel = () => {
    cancelRef.current?.();
    setUpload(IDLE_STATE);
  };

  const handleDelete = (id: string) => {
    setCVs((prev) => prev.filter((cv) => cv.id !== id));
  };

  const isUploading = upload.status === "uploading";

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Upload card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-[15px] font-semibold text-gray-900">Upload your CV</h2>
          <p className="mt-1 text-sm text-gray-500">
            We'll parse it automatically and use it to personalise your applications.
          </p>
        </div>

        {/* Drop zone */}
        <DropZone onFileSelect={handleFileSelect} disabled={isUploading} />

        {/* Validation message */}
        {upload.validation && !isUploading && upload.status !== "success" && (
          <div className="mt-4">
            <FileValidationMessage validation={upload.validation} />
          </div>
        )}

        {/* Upload progress */}
        {upload.file && upload.status !== "idle" && (
          <div className="mt-4">
            <UploadProgress
              file={upload.file}
              progress={upload.progress}
              status={upload.status}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Manual upload button */}
        {upload.file && upload.validation?.valid && upload.status === "idle" && (
          <div className="mt-4">
            <button
              onClick={() => handleFileSelect(upload.file!)}
              className="
                w-full rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white
                hover:bg-brand-700 active:scale-[0.99]
                transition-all duration-100
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
              "
            >
              Upload CV
            </button>
          </div>
        )}

        {/* Tips */}
        <ul className="mt-5 space-y-1.5" aria-label="Upload tips">
          {[
            "Use a clean, single-column layout for best AI parsing results.",
            "Include your latest work experience, skills and education.",
            "You can upload multiple versions and choose one per application.",
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-xs text-gray-400">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gray-300" aria-hidden />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Recent CVs */}
      <div>
        {cvs.length > 0 ? (
          <RecentCVs cvs={cvs} onDelete={handleDelete} />
        ) : (
          <>
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-900">Recent uploads</h2>
            </div>
            <EmptyState />
          </>
        )}
      </div>
    </div>
  );
}

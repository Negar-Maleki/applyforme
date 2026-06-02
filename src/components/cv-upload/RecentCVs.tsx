"use client";

import { DownloadIcon, TrashIcon } from "@/components/layout/Icons";
import type { UploadedCV } from "@/types";

interface RecentCVsProps {
  cvs: UploadedCV[];
  onDelete: (id: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function CVTypeBadge({ type }: { type: UploadedCV["type"] }) {
  return (
    <span
      className={`
        inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider
        ${type === "pdf" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}
      `}
    >
      {type}
    </span>
  );
}

function CVRow({ cv, onDelete }: { cv: UploadedCV; onDelete: (id: string) => void }) {
  return (
    <div className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white px-4 py-3.5 hover:border-gray-200 hover:shadow-sm transition-all duration-100">
      {/* Type badge */}
      <CVTypeBadge type={cv.type} />

      {/* Name + meta */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{cv.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-400">{formatBytes(cv.size)}</span>
          <span className="text-gray-200">·</span>
          <span className="text-xs text-gray-400">{timeAgo(cv.uploadedAt)}</span>
          {cv.status === "active" && (
            <>
              <span className="text-gray-200">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          aria-label={`Download ${cv.name}`}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <DownloadIcon className="h-4 w-4" />
        </button>
        <button
          aria-label={`Delete ${cv.name}`}
          onClick={() => onDelete(cv.id)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <TrashIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function RecentCVs({ cvs, onDelete }: RecentCVsProps) {
  return (
    <section aria-label="Recent CVs">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900">Recent uploads</h2>
        <span className="text-xs text-gray-400">
          {cvs.length} file{cvs.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="space-y-2">
        {cvs.map((cv) => (
          <CVRow key={cv.id} cv={cv} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}

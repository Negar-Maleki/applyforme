"use client";

import { FileTextIcon } from "@/components/layout/Icons";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-white px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
        <FileTextIcon className="h-6 w-6 text-gray-400" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-700">No CVs uploaded yet</p>
        <p className="text-xs text-gray-400 max-w-[240px]">
          Upload your first CV above and we'll use it to tailor your job applications.
        </p>
      </div>
    </div>
  );
}

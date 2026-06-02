"use client";

import { CheckCircleIcon, AlertCircleIcon } from "@/components/layout/Icons";
import type { FileValidation } from "@/types";

interface FileValidationMessageProps {
  validation: FileValidation;
}

const config = {
  error: {
    container: "bg-red-50 border-red-200 text-red-800",
    icon: <AlertCircleIcon className="h-4 w-4 text-red-500 shrink-0 mt-px" />,
  },
  warning: {
    container: "bg-amber-50 border-amber-200 text-amber-800",
    icon: <AlertCircleIcon className="h-4 w-4 text-amber-500 shrink-0 mt-px" />,
  },
  info: {
    container: "bg-brand-50 border-brand-200 text-brand-800",
    icon: <CheckCircleIcon className="h-4 w-4 text-brand-500 shrink-0 mt-px" />,
  },
};

export default function FileValidationMessage({ validation }: FileValidationMessageProps) {
  const { container, icon } = config[validation.type];

  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${container}`}
    >
      {icon}
      <span>{validation.message}</span>
    </div>
  );
}

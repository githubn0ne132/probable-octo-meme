"use client";

import { useState, useRef } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function UploadButton() {
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setStatus("uploading");
    setErrorMessage("");
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      router.refresh(); // Refresh data
      setStatus("success");
      // Reset status after a few seconds
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Failed to upload.");
    } finally {
      // Reset input value to allow uploading the same file again if needed
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        onClick={handleButtonClick}
        disabled={status === "uploading"}
        className="cursor-pointer"
        aria-label="Import CSV file"
      >
        {status === "uploading" ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        Import CSV
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleUpload}
        disabled={status === "uploading"}
        aria-hidden="true"
        tabIndex={-1}
      />

      {status === "error" && (
        <div
          className="text-sm text-red-500 flex items-center gap-1 animate-in fade-in slide-in-from-top-1"
          role="alert"
        >
          <AlertCircle className="h-4 w-4" />
          <span>{errorMessage}</span>
        </div>
      )}

      {status === "success" && (
        <div
          className="text-sm text-green-600 flex items-center gap-1 animate-in fade-in slide-in-from-top-1"
          role="status"
        >
          <CheckCircle className="h-4 w-4" />
          <span>Done!</span>
        </div>
      )}
    </div>
  );
}

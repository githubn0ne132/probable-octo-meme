"use client";

import { useState, useRef } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function UploadButton() {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleButtonClick = () => {
    setError(null);
    fileInputRef.current?.click();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setIsUploading(true);
    setError(null);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      router.refresh(); // Refresh data
    } catch (err) {
      console.error(err);
      setError("Error uploading file. Please ensure it's a valid CSV.");
    } finally {
      setIsUploading(false);
      // Reset input
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        disabled={isUploading}
        onClick={handleButtonClick}
        className="cursor-pointer"
        aria-label="Import CSV transaction file"
      >
        {isUploading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        Import CSV
      </Button>

      <input
        type="file"
        accept=".csv"
        className="hidden"
        ref={fileInputRef}
        onChange={handleUpload}
        disabled={isUploading}
        tabIndex={-1}
        aria-hidden="true"
      />

      {error && (
        <div className="flex items-center text-xs text-red-600 animate-in fade-in slide-in-from-top-1" role="alert">
          <AlertCircle className="mr-1 h-3 w-3" />
          {error}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function UploadButton() {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setError(null);
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      router.refresh(); // Refresh data
    } catch (err) {
      console.error(err);
      setError("Failed to upload file. Please check the format.");
    } finally {
      setIsUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <input
        type="file"
        ref={fileInputRef}
        accept=".csv"
        className="hidden"
        onChange={handleFileChange}
        disabled={isUploading}
        aria-label="Upload CSV file"
      />
      <Button
        onClick={handleButtonClick}
        disabled={isUploading}
        className="cursor-pointer"
      >
        {isUploading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        Import CSV
      </Button>

      {error && (
        <div
          className="flex items-center text-sm text-red-500 animate-in fade-in slide-in-from-top-1"
          role="alert"
        >
          <AlertCircle className="mr-1 h-4 w-4" />
          {error}
        </div>
      )}
    </div>
  );
}

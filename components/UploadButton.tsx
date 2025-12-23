"use client";

import { useState, useRef } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function UploadButton() {
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    setErrorMessage(null);
    fileInputRef.current?.click();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setIsUploading(true);
    setErrorMessage(null);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      router.refresh(); // Refresh data
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to upload file. Please try again.");
    } finally {
      setIsUploading(false);
      // Reset input
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <input
        type="file"
        accept=".csv"
        className="hidden"
        ref={fileInputRef}
        onChange={handleUpload}
        disabled={isUploading}
        aria-label="Upload CSV file"
      />
      <Button
        disabled={isUploading}
        onClick={handleButtonClick}
        className="cursor-pointer"
      >
        {isUploading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        Import CSV
      </Button>
      {errorMessage && (
        <div className="flex items-center text-sm text-red-500" role="alert">
          <AlertCircle className="mr-1 h-4 w-4" />
          {errorMessage}
        </div>
      )}
    </div>
  );
}

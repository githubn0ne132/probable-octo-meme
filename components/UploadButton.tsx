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

  const handleButtonClick = () => {
    setError(null);
    fileInputRef.current?.click();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError(null);
    const formData = new FormData();
    formData.append("file", files[0]);

    try {
      await processFile(formData);
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Upload failed. Check format.");
    } finally {
      setIsUploading(false);
      // Reset input value to allow selecting the same file again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        accept=".csv"
        className="hidden"
        onChange={handleUpload}
        disabled={isUploading}
        tabIndex={-1}
        aria-hidden="true"
      />
      <Button
        onClick={handleButtonClick}
        disabled={isUploading}
        className="cursor-pointer"
        aria-label={isUploading ? "Importing CSV..." : "Import CSV file"}
      >
        {isUploading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
        )}
        Import CSV
      </Button>
      {error && (
        <div className="absolute top-full right-0 mt-2 z-50">
           <div className="text-xs text-destructive bg-background border border-destructive px-2 py-1 rounded flex items-center whitespace-nowrap shadow-md" role="alert">
             <AlertCircle className="w-3 h-3 mr-1" /> {error}
           </div>
        </div>
      )}
    </div>
  );
}

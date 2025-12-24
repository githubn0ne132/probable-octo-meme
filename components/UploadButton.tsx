"use client";

import { useState, useRef, useEffect } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type UploadStatus = "idle" | "uploading" | "success" | "error";

export function UploadButton() {
  const [status, setStatus] = useState<UploadStatus>("idle");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      const timer = setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setStatus("uploading");
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      setStatus("success");
      router.refresh();
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      // Reset input value to allow selecting the same file again
      e.target.value = "";
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="relative">
      <Button
        disabled={status === "uploading"}
        onClick={handleClick}
        variant={status === "error" ? "destructive" : "default"}
        className={cn(
          "relative transition-all duration-300 min-w-[140px]",
          status === "success" && "bg-green-600 hover:bg-green-700 text-white",
        )}
        aria-label={
          status === "uploading"
            ? "Uploading file"
            : status === "success"
              ? "Upload successful"
              : status === "error"
                ? "Upload failed"
                : "Import CSV file"
        }
      >
        {status === "uploading" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
            Importing...
          </>
        ) : status === "success" ? (
          <>
            <Check className="mr-2 h-4 w-4" aria-hidden="true" />
            Done!
          </>
        ) : status === "error" ? (
          <>
            <X className="mr-2 h-4 w-4" aria-hidden="true" />
            Failed
          </>
        ) : (
          <>
            <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
            Import CSV
          </>
        )}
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
    </div>
  );
}

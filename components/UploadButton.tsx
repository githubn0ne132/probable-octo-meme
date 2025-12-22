"use client";

import { useState, useRef } from "react";
import { processFile } from "@/lib/ingest";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, Check, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

type UploadState = "idle" | "uploading" | "success" | "error";

export function UploadButton() {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (uploadState === "idle" || uploadState === "error") {
      inputRef.current?.click();
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setUploadState("uploading");
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      await processFile(formData);
      setUploadState("success");
      router.refresh(); // Refresh data

      // Reset after 2 seconds
      setTimeout(() => {
        setUploadState("idle");
      }, 2000);
    } catch (err) {
      console.error(err);
      setUploadState("error");

      // Reset after 3 seconds
      setTimeout(() => {
        setUploadState("idle");
      }, 3000);
    } finally {
      // Reset input value to allow selecting the same file again
      e.target.value = "";
    }
  };

  const getButtonContent = () => {
    switch (uploadState) {
      case "uploading":
        return (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Importing...
          </>
        );
      case "success":
        return (
          <>
            <Check className="mr-2 h-4 w-4" />
            Done!
          </>
        );
      case "error":
        return (
          <>
            <XCircle className="mr-2 h-4 w-4" />
            Failed
          </>
        );
      default:
        return (
          <>
            <Upload className="mr-2 h-4 w-4" />
            Import CSV
          </>
        );
    }
  };

  const getVariant = () => {
    switch (uploadState) {
      case "success":
        return "default"; // Could use a success color if available, but default is fine
      case "error":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleUpload}
        disabled={uploadState === "uploading"}
        aria-hidden="true"
        tabIndex={-1}
      />
      <Button
        onClick={handleClick}
        disabled={uploadState === "uploading" || uploadState === "success"}
        variant={getVariant()}
        className="min-w-[140px]" // Prevent width jumping
      >
        {getButtonContent()}
      </Button>
    </>
  );
}

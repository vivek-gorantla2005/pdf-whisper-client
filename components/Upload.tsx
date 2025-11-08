"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { UploadCloud } from "lucide-react";

const Viewer = dynamic(
  () =>
    import("@react-pdf-viewer/core").then((mod) => ({
      default: mod.Viewer,
    })),
  { ssr: false }
);

const Worker = dynamic(
  () =>
    import("@react-pdf-viewer/core").then((mod) => ({
      default: mod.Worker,
    })),
  { ssr: false }
);

const Upload = () => {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>("");

  const [fileId, setFileId] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      setFileUrl(blobUrl);
      setFileName(file.name);
      await handleUpload(file)
    }
  };

  const handleUpload = async (file: File) => {
    try {

      setIsUploading(true);
      console.log("uploading")
      const form = new FormData();
      form.append("pdffile", file);
      const res = await fetch("http://localhost:9000/uploadpdf", {
        method: "POST",
        body: form
      })

      if (!res.ok) {
        throw new Error("Upload failed. Check backend logs.");
      }

      const data = await res.json();
      console.log("Upload success:", data);

      const supabaseId = data.file?.id || data.id || data.fileId;
      setFileId(supabaseId);
      localStorage.setItem("pdfId", supabaseId);
    } catch (err) {
      console.log("an error occured while uploading!!", err)
    }
  }

  const handleRemoveFile = () => {
    setFileUrl(null);
    setFileName("");
    setFileId(null);
  };

  return (
    <div className="h-screen w-full flex flex-col rounded-2xl">
      <div className="p-4 sticky top-0 z-10 flex flex-col gap-2">
        {!fileName ? (
          <p className="font-extrabold text-8xl mt-2 text-[#a6301b]">Upload a pdf to get started!</p>
        ) : (
          <div className="flex items-center justify-between px-3 py-2 rounded-md shadow-sm">
            <span className="text-sm  font-extrabold truncate">
              {fileName}
            </span>
            <button
              onClick={handleRemoveFile}
              className="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md"
            >
              close
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
          {fileUrl ? (
            <Viewer fileUrl={fileUrl} />
          ) : (
            <div className="flex flex-col items-center justify-center gap-6 border-2 border-dashed border-white/20 bg-white/5 rounded-2xl p-12 hover:bg-white/10 transition-all duration-300">
              <UploadCloud className="text-[#a6301b]" size={48} />
              <p className="text-gray-300 font-bold">
                Drag & drop or choose a file to upload
              </p>

              <label className="relative cursor-pointer bg-[#a6301b] hover:opacity-90 transition-all px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow-md">
                Choose File
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </label>
            </div>
          )}
        </Worker>
      </div>
    </div>
  );
};

export default Upload;

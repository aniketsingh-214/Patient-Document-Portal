import { API } from "../api/api";
import { useState } from "react";

export default function UploadForm({ refresh }) {
  const [status, setStatus] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    if (!file || file.type !== "application/pdf") {
      alert("Only PDF allowed");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setStatus("Uploading...");
      await API.post("/documents/upload", formData);
      setStatus("✅ Uploaded Successfully");
      refresh();
    } catch {
      setStatus("❌ Upload Failed");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="relative">
        <input 
          type="file" 
          accept="application/pdf" 
          onChange={handleUpload}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer transition-all duration-200"
        />
      </div>
      {status && (
        <p className={`mt-4 text-sm font-medium px-4 py-3 rounded-lg ${
          status.includes("✅") ? "bg-green-50 text-green-700 border border-green-200" :
          status.includes("❌") ? "bg-red-50 text-red-700 border border-red-200" :
          "bg-blue-50 text-blue-700 border border-blue-200"
        }`}>
          {status}
        </p>
      )}
    </div>
  );
}
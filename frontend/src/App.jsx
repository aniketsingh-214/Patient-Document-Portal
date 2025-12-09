import { useEffect, useState } from "react";
import { API } from "./api/api";
import UploadForm from "./components/UploadForm";
import FileList from "./components/FileList";

function App() {
  const [files, setFiles] = useState([]);

  const fetchFiles = async () => {
    const res = await API.get("/documents");
    setFiles(res.data);
  };

  useEffect(() => {
    async function loadFiles() {
      await fetchFiles();
    }
    loadFiles();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text">
              Patient Document Portal
            </h1>
            <p className="text-gray-600 text-lg">
              Securely upload and manage your medical documents
            </p>
          </header>

          <div className="space-y-8">
            <UploadForm refresh={fetchFiles} />
            <FileList files={files} refresh={fetchFiles} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
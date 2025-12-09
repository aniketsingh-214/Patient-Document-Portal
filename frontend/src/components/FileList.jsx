import { API } from "../api/api";

export default function FileList({ files, refresh }) {
  const deleteFile = async (id) => {
    await API.delete(`/documents/${id}`);
    refresh();
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Uploaded Documents</h3>

      {files.length === 0 && (
        <p className="text-gray-500 text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          No files uploaded yet
        </p>
      )}

      <ul className="space-y-3">
        {files.map(file => (
          <li 
            key={file._id} 
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <b className="text-lg font-semibold text-gray-900 block truncate">
                  {file.filename}
                </b>
                <span className="text-sm text-gray-500 mt-1 block">
                  Size: {(file.filesize / 1024).toFixed(2)} KB
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a 
                  href={`http://localhost:5000/documents/${file._id}`} 
                  target="_blank"
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Download
                </a>

                <button 
                  onClick={() => deleteFile(file._id)}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
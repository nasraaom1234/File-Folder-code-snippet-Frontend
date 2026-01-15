import React from 'react';
import { FileText, Download, Trash2, ExternalLink, HardDrive } from 'lucide-react';

const FileCard = ({ file, onDelete, onDownload }) => {
  const getFileIcon = (type) => {
    return <FileText size={24} />;
  };

  return (
    <div className="glass-card p-5 rounded-2xl group animate-scale-in hover:scale-[1.01] transition-all border border-white/5 hover:border-blue-500/30">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-white/5 rounded-xl text-blue-400 group-hover:bg-blue-500/10 transition-all border border-white/5 group-hover:border-blue-500/20">
          {getFileIcon(file.type)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-sm truncate group-hover:text-blue-400 transition-colors">
            {file.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              {(file.size / 1024).toFixed(1)} KB
            </span>
            <span className="text-[10px] text-gray-700">•</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              {new Date(file.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); onDownload(file._id, file.name); }}
            className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
            title="Download"
          >
            <Download size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(file._id); }}
            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileCard;
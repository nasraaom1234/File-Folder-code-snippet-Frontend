import React from 'react';
import { Folder as FolderIcon, Trash2, ExternalLink, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FolderCard = ({ folder, onDelete, onDownload }) => {
  const navigate = useNavigate();

  const handleOpen = () => {
    navigate(`/folders/${folder._id}`);
  };

  return (
    <div
      onClick={handleOpen}
      className="glass-card p-6 rounded-[32px] group animate-scale-in hover:scale-[1.02] transition-all duration-500 border border-white/5 hover:border-emerald-500/20 cursor-pointer"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 group-hover:bg-emerald-500/20 transition-all border border-emerald-500/10 group-hover:border-emerald-500/30 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <FolderIcon size={28} fill="currentColor" fillOpacity={0.1} />
        </div>
        <div className="flex items-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
          <button
            className="p-2 text-gray-500 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); onDownload(folder._id, folder.name); }}
            title="Download ZIP"
          >
            <Download size={16} />
          </button>
          <button
            className="p-2 text-gray-500 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); /* any extra action */ }}
            title="View Details"
          >
            <ExternalLink size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(folder._id); }}
            className="p-2 text-gray-500 hover:text-red-400 transition-colors"
            title="Delete Folder"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-white font-bold group-hover:text-emerald-400 transition-colors truncate text-lg tracking-tight">
          {folder.name}
        </h3>
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
          {folder.itemCount || 0} items • {new Date(folder.createdAt || Date.now()).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-6 pt-6 border-t border-white/[0.03] flex items-center justify-between">
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`w-7 h-7 rounded-full border-2 border-dark-900 flex items-center justify-center text-[10px] font-bold
                            ${i === 1 ? 'bg-emerald-500 text-white' : i === 2 ? 'bg-cyan-500 text-white' : 'bg-dark-800 text-gray-500'}
                        `}>
              {i === 3 ? '+' : String.fromCharCode(64 + i)}
            </div>
          ))}
        </div>
        <button
          onClick={handleOpen}
          className="text-[10px] font-black text-emerald-400 uppercase tracking-widest hover:text-white transition-all bg-emerald-500/5 px-3 py-1.5 rounded-lg border border-emerald-500/10"
        >
          Open
        </button>
      </div>
    </div>
  );
};

export default FolderCard;
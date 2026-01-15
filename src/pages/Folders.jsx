import React, { useState, useEffect } from 'react';
import FolderCard from '../components/folders/FolderCard';
import { Plus, Search, Filter } from 'lucide-react';
import Modal from '../components/common/Modal';
import { getFolders, createFolder, deleteFolder } from '../api/folderApi';
import { downloadFolder } from '../api/fileApi';

const Folders = () => {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchFolders();
  }, []);

  const fetchFolders = async () => {
    try {
      setLoading(true);
      const { data } = await getFolders();
      setFolders(data);
    } catch (error) {
      console.error('Failed to fetch folders');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    setIsCreating(true);
    try {
      await createFolder({ name: newFolderName });
      setNewFolderName('');
      setIsModalOpen(false);
      fetchFolders();
    } catch (error) {
      alert('Failed to create folder');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDownloadFolder = async (id, name) => {
    try {
      const res = await downloadFolder(id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${name}.zip`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Download failed. Ensure folder is not empty.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this folder? All files inside will be lost.')) {
      try {
        await deleteFolder(id);
        setFolders(prev => prev.filter(f => f._id !== id));
      } catch (error) {
        alert('Failed to delete folder');
      }
    }
  };

  const filteredFolders = folders.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Your Folders</h1>
          <p className="text-gray-400 mt-2 text-sm font-medium">Manage and organize your projects efficiently.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="glass-button px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-emerald-500/10"
          >
            <Plus size={18} />
            New Folder
          </button>
        </div>
      </div>

      {/* toolbar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search folders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder-gray-600"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-48 bg-white/5 rounded-3xl animate-pulse"></div>
          ))}
        </div>
      ) : filteredFolders.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFolders.map((folder, idx) => (
            <div key={folder._id} className={`stagger-${(idx % 5) + 1}`}>
              <FolderCard
                folder={folder}
                onDelete={handleDelete}
                onDownload={handleDownloadFolder}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center glass-panel rounded-[40px] border border-white/5">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-700">
            <Search size={44} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No folders found</h3>
          <p className="text-gray-500 max-w-xs mx-auto text-sm leading-relaxed">
            {searchTerm ? 'No folders match your search criteria.' : 'Start organizing your work by creating your first folder.'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-8 text-xs font-bold text-emerald-400 px-6 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all uppercase tracking-widest"
            >
              Create Folder
            </button>
          )}
        </div>
      )}

      {/* New Folder Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Folder"
      >
        <form onSubmit={handleCreateFolder} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Folder Name</label>
            <input
              autoFocus
              type="text"
              placeholder="e.g. Frontend Projects"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 shadow-inner"
            />
          </div>
          <button
            type="submit"
            disabled={isCreating || !newFolderName.trim()}
            className="w-full glass-button py-4 rounded-2xl flex items-center justify-center gap-3 font-bold group shadow-xl shadow-emerald-500/10 disabled:opacity-50"
          >
            {isCreating ? 'Creating...' : 'Create Folder'}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Folders;
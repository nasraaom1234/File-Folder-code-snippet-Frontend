import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFiles, deleteFile, downloadFile } from '../api/fileApi';
import { getFolders } from '../api/folderApi';
import FileCard from '../components/files/FileCard';
import FileUpload from '../components/files/FileUpload';
import { ArrowLeft, Folder, Search, HardDrive, Filter, Grid, List as ListIcon } from 'lucide-react';
import Input from '../components/common/Input';

const FolderDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [files, setFiles] = useState([]);
    const [folder, setFolder] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [filesRes, foldersRes] = await Promise.all([
                getFiles(),
                getFolders()
            ]);

            const currentFolder = foldersRes.data.find(f => f._id === id);
            setFolder(currentFolder);

            if (currentFolder) {
                // Filter files that belong to this folder name
                const folderFiles = filesRes.data.filter(f => f.folderName === currentFolder.name);
                setFiles(folderFiles);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    const handleDelete = async (fileId) => {
        if (window.confirm('Are you sure you want to delete this file?')) {
            try {
                await deleteFile(fileId);
                fetchData();
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const handleDownload = async (fileId, name) => {
        try {
            const res = await downloadFile(fileId);
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', name);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (err) {
            alert('Download failed');
        }
    };

    const filteredFiles = files.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!folder) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-white">Folder not found</h2>
                <button onClick={() => navigate('/folders')} className="mt-4 text-brand-primary flex items-center gap-2 mx-auto">
                    <ArrowLeft size={18} /> Back to Folders
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <button
                        onClick={() => navigate('/folders')}
                        className="text-gray-500 hover:text-white transition-all flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest"
                    >
                        <ArrowLeft size={14} /> Back to Folders
                    </button>
                    <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-4">
                        <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary border border-brand-primary/20 shadow-lg shadow-brand-primary/5">
                            <Folder size={32} fill="currentColor" fillOpacity={0.1} />
                        </div>
                        {folder.name}
                    </h1>
                    <p className="text-gray-400 mt-3 text-sm font-medium leading-relaxed">
                        Contains {files.length} items • Created on {new Date(folder.createdAt).toLocaleDateString()}
                    </p>
                </div>

                <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl shadow-xl">
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Usage</p>
                        <p className="text-sm font-bold text-brand-primary">
                            {(files.reduce((acc, f) => acc + (f.size || 0), 0) / (1024 * 1024 * 1024)).toFixed(2)} GB / 100 GB
                        </p>
                    </div>
                </div>
            </div>

            {/* Upload Area */}
            <div className="animate-slide-up stagger-1">
                <FileUpload onUploadSuccess={fetchData} targetFolderName={folder.name} />
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Search files in this folder..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={<Search size={18} />}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all shadow-lg">
                        <Filter size={20} />
                    </button>
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <button className="p-3 bg-brand-primary/10 border border-brand-primary/20 rounded-xl text-brand-primary shadow-lg">
                        <Grid size={20} />
                    </button>
                    <button className="p-3 text-gray-500 hover:text-white transition-all">
                        <ListIcon size={20} />
                    </button>
                </div>
            </div>

            {/* Files Grid */}
            {filteredFiles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredFiles.map((file, idx) => (
                        <FileCard
                            key={file._id}
                            file={file}
                            onDelete={handleDelete}
                            onDownload={handleDownload}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center glass-panel rounded-[40px] border border-white/5 space-y-6">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-700">
                        <HardDrive size={48} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">This folder is empty</h3>
                        <p className="text-gray-500 max-w-xs mx-auto text-sm leading-relaxed">
                            {searchTerm ? `No files match "${searchTerm}" in this folder.` : "You haven't uploaded any files to this folder yet. Use the main Files page to upload items."}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FolderDetail;

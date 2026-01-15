import React, { useState, useEffect } from 'react';
import FileCard from '../components/files/FileCard';
import FileUpload from '../components/files/FileUpload';
import { getFiles, deleteFile } from '../api/fileApi';
import { Search, HardDrive, Filter, Grid, List as ListIcon } from 'lucide-react';
import Input from '../components/common/Input';

const Files = () => {
    const [files, setFiles] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchFiles = async () => {
        try {
            setLoading(true);
            const res = await getFiles();
            setFiles(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFiles();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this file?')) {
            try {
                await deleteFile(id);
                fetchFiles();
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const handleDownload = async (id, name) => {
        try {
            const res = await downloadFile(id);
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

    const totalUsageBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
    const totalUsageGB = (totalUsageBytes / (1024 * 1024 * 1024)).toFixed(2);
    const storageLimitGB = 100;
    const usagePercentage = Math.min((totalUsageBytes / (storageLimitGB * 1024 * 1024 * 1024)) * 100, 100);

    const filteredFiles = files.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-10 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                        Your Files
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm font-medium leading-relaxed">
                        Securely store and share your documents in the cloud.
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Storage Used</p>
                        <p className="text-sm font-bold text-blue-400">{totalUsageGB} GB / {storageLimitGB} GB</p>
                    </div>
                    <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-400" style={{ width: `${usagePercentage || 1}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Upload Area */}
            <div className="animate-slide-up stagger-1">
                <FileUpload onUploadSuccess={fetchFiles} />
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-4 animate-slide-up stagger-2">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Search your documents..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={<Search size={18} />}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
                        <Filter size={20} />
                    </button>
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <button className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
                        <Grid size={20} />
                    </button>
                    <button className="p-3 text-gray-500 hover:text-white transition-all">
                        <ListIcon size={20} />
                    </button>
                </div>
            </div>

            {/* Content */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 rounded-3xl bg-white/[0.03] animate-pulse border border-white/5"></div>
                    ))}
                </div>
            ) : filteredFiles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up stagger-3">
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
                        <h3 className="text-xl font-bold text-white">No files found</h3>
                        <p className="text-gray-500 max-w-xs mx-auto text-sm leading-relaxed">
                            {searchTerm ? `We couldn't find anything matching "${searchTerm}"` : "You haven't uploaded any documents yet. Drag and drop to get started."}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Files;

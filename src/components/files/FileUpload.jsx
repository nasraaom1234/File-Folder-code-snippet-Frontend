import React, { useState, useRef } from 'react';
import { uploadFile, uploadFolder } from '../../api/fileApi';
import { UploadCloud, File, X, CheckCircle2, FolderUp, FileUp, Sparkles } from 'lucide-react';
import Button from '../common/Button';

const FileUpload = ({ onUploadSuccess, targetFolderName = null }) => {
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [isFolderMode, setIsFolderMode] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState('idle');
    const fileInputRef = useRef(null);
    const folderInputRef = useRef(null);

    const traverseFileTree = async (item, path = '') => {
        return new Promise((resolve) => {
            if (item.isFile) {
                item.file((file) => {
                    file.customRelativePath = path + file.name;
                    resolve([file]);
                });
            } else if (item.isDirectory) {
                const dirReader = item.createReader();
                dirReader.readEntries(async (entries) => {
                    const filePromises = entries.map(entry => traverseFileTree(entry, path + item.name + '/'));
                    const nestedFiles = await Promise.all(filePromises);
                    resolve(nestedFiles.flat());
                });
            } else {
                resolve([]);
            }
        });
    };

    const handleFileChange = (e, isFolder) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setIsFolderMode(isFolder);
            setSelectedFiles(files.map(f => {
                f.customRelativePath = f.webkitRelativePath || f.name;
                return f;
            }));
            setStatus('idle');
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        setIsDragging(false);

        const items = Array.from(e.dataTransfer.items);
        if (items.length > 0) {
            const entryPromises = items.map(item => {
                const entry = item.webkitGetAsEntry();
                if (entry) return traverseFileTree(entry);
                return [];
            });

            const allFiles = (await Promise.all(entryPromises)).flat();
            if (allFiles.length > 0) {
                const droppedfolder = items[0].webkitGetAsEntry()?.isDirectory;
                setIsFolderMode(droppedfolder || allFiles.length > 1);
                setSelectedFiles(allFiles);
                setStatus('idle');
            }
        }
    };

    const handleUpload = async () => {
        if (selectedFiles.length === 0) return;
        setUploading(true);
        setStatus('uploading');

        const formData = new FormData();
        const activeFolderName = targetFolderName || (isFolderMode ? null : null); // Backend extracts it if null

        try {
            if (isFolderMode || selectedFiles.length > 1) {
                selectedFiles.forEach((file) => {
                    formData.append('files', file);
                    formData.append('relativePaths', file.customRelativePath || file.name);
                });
                if (targetFolderName) formData.append('folderName', targetFolderName);
                await uploadFolder(formData);
            } else {
                formData.append('file', selectedFiles[0]);
                formData.append('relativePath', selectedFiles[0].name);
                if (targetFolderName) formData.append('folderName', targetFolderName);
                await uploadFile(formData);
            }

            setStatus('success');
            setTimeout(() => {
                onUploadSuccess();
                setSelectedFiles([]);
                setStatus('idle');
            }, 1000);
        } catch (error) {
            console.error('Upload error:', error);
            alert('Upload failed');
            setStatus('idle');
        } finally {
            setUploading(false);
        }
    };

    const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);

    return (
        <div className="w-full">
            <div
                className={`relative h-80 border-2 border-dashed rounded-[40px] transition-all duration-700 overflow-hidden group
                    ${isDragging ? 'border-brand-primary bg-brand-primary/10 scale-[1.01]' : 'border-white/10 bg-white/[0.01]'}
                    ${selectedFiles.length > 0 ? 'border-solid border-brand-primary/40 bg-brand-primary/[0.04]' : 'hover:border-white/20'}
                `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {/* Visual Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[100px] -mr-32 -mt-32 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/10 blur-[100px] -ml-32 -mb-32 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <input
                    type="file"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={(e) => handleFileChange(e, false)}
                    multiple
                />
                <input
                    type="file"
                    className="hidden"
                    ref={folderInputRef}
                    onChange={(e) => handleFileChange(e, true)}
                    webkitdirectory=""
                    directory=""
                />

                {selectedFiles.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center p-10 z-10 relative">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-black text-white tracking-tight flex items-center justify-center gap-3">
                                <Sparkles className="text-brand-primary" size={24} />
                                Smart Upload Zone
                            </h3>
                            <p className="text-gray-500 text-sm font-bold uppercase tracking-[0.2em] mt-2">
                                drag and drop anything
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
                            {/* File Card */}
                            <button
                                onClick={() => fileInputRef.current.click()}
                                className="flex-1 glass group/card p-8 rounded-[32px] border border-white/10 hover:border-brand-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/20 bg-white/[0.02]"
                            >
                                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary mb-6 mx-auto group-hover/card:scale-110 group-hover/card:rotate-6 transition-all duration-500 border border-brand-primary/20">
                                    <FileUp size={32} />
                                </div>
                                <h4 className="text-white font-black text-sm uppercase tracking-widest">Select Files</h4>
                                <p className="text-[10px] text-gray-500 mt-2 font-bold leading-relaxed">Documents, Images, or Archives</p>
                            </button>

                            {/* Folder Card */}
                            <button
                                onClick={() => folderInputRef.current.click()}
                                className="flex-1 glass group/card p-8 rounded-[32px] border border-white/10 hover:border-brand-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/20 bg-white/[0.02]"
                            >
                                <div className="w-16 h-16 bg-brand-secondary/10 rounded-2xl flex items-center justify-center text-brand-secondary mb-6 mx-auto group-hover/card:scale-110 group-hover/card:rotate-6 transition-all duration-500 border border-brand-secondary/20">
                                    <FolderUp size={32} />
                                </div>
                                <h4 className="text-white font-black text-sm uppercase tracking-widest">Select Folder</h4>
                                <p className="text-[10px] text-gray-500 mt-2 font-bold leading-relaxed">Entire Directories & Subfolders</p>
                            </button>
                        </div>

                        <div className="mt-8 flex items-center gap-6 opacity-40">
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">Secure Encryption</span>
                            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">High Speed</span>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center p-10 z-10 relative">
                        <div className="w-full max-w-md space-y-8">
                            <div className="glass-panel p-6 rounded-[32px] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-6 group/item animate-scale-in">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white border shadow-lg group-hover/item:scale-105 transition-transform
                                    ${isFolderMode ? 'bg-brand-secondary shadow-brand-secondary/20 border-brand-secondary/30' : 'bg-brand-primary shadow-brand-primary/20 border-brand-primary/30'}
                                `}>
                                    {isFolderMode ? <FolderUp size={32} /> : <File size={32} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-base font-black text-white truncate uppercase tracking-wider">
                                        {isFolderMode ? `${selectedFiles.length} items from folder` : selectedFiles[0].name}
                                    </h4>
                                    <div className="flex items-center gap-3 mt-1.5">
                                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">
                                            {(totalSize / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                        <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md
                                            ${isFolderMode ? 'text-brand-secondary bg-brand-secondary/10' : 'text-brand-primary bg-brand-primary/10'}
                                        `}>
                                            {isFolderMode ? 'Directory' : 'Single Item'}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedFiles([])}
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all border border-transparent hover:border-red-400/20"
                                    disabled={uploading}
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {status === 'success' ? (
                                <div className="flex flex-col items-center gap-4 animate-fade-in py-6">
                                    <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center border border-green-500/30">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <span className="text-xs font-black text-green-400 uppercase tracking-[0.3em]">Vault Secured Successfully</span>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {uploading && (
                                        <div className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-black text-brand-primary uppercase tracking-[0.2em] px-1">
                                                <span className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></div>
                                                    Encrypted streaming...
                                                </span>
                                                <span className="animate-pulse">Loading</span>
                                            </div>
                                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                                <div className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent animate-shimmer w-full" style={{ backgroundSize: '200% 100%' }}></div>
                                            </div>
                                        </div>
                                    )}
                                    <Button
                                        onClick={handleUpload}
                                        className="w-full py-6 shadow-[0_15px_30px_rgba(var(--brand-primary),0.2)] text-xs font-black uppercase tracking-[0.4em] rounded-[24px] hover:scale-[1.02] active:scale-95 transition-all"
                                        disabled={uploading}
                                    >
                                        {uploading ? 'Processing...' : `Initialize ${isFolderMode ? 'Folder' : 'File'} Upload`}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileUpload;

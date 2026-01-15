import React, { useEffect, useState } from 'react';
import { getFiles, deleteFile, downloadFile } from '../../api/fileApi';
import Button from '../common/Button';
import Loader from '../common/Loader';

const FileList = ({ refreshTrigger }) => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const { data } = await getFiles();
                setFiles(data);
            } catch (error) {
                console.error('Failed to fetch files');
            } finally {
                setLoading(false);
            }
        };
        fetchFiles();
    }, [refreshTrigger]);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this file?')) {
            await deleteFile(id);
            setFiles(files.filter(f => f._id !== id));
        }
    };

    const handleDownload = async (id, filename) => {
        const response = await downloadFile(id);
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
    };

    if (loading) return <Loader />;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => (
                <div key={file._id} className="glass p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-all group border border-white/5">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="font-bold text-white truncate">{file.name}</p>
                        <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleDownload(file._id, file.name)} className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors" title="Download">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        </button>
                        <button onClick={() => handleDelete(file._id)} className="p-2 text-gray-400 hover:text-red-400 bg-white/5 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>
            ))}
            {files.length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-500 bg-dark-card rounded-xl border-dashed border-2 border-white/10">
                    <p>No files uploaded yet.</p>
                </div>
            )}
        </div>
    );
};

export default FileList;

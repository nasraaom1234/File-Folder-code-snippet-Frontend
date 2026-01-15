import api from './axios';

export const uploadFile = (formData) => api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
});
export const uploadFolder = (formData) => api.post('/files/upload-folder', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
});
export const getFiles = () => api.get('/files');
export const deleteFile = (id) => api.delete(`/files/${id}`);
export const downloadFile = (id) => api.get(`/files/${id}/download`, { responseType: 'blob' });
export const downloadFolder = (id) => api.get(`/files/folder/${id}/download`, { responseType: 'blob' });

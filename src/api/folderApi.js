import api from './axios';

export const getFolders = () => api.get('/folders');
export const createFolder = (folderData) => api.post('/folders', folderData);
export const deleteFolder = (id) => api.delete(`/folders/${id}`);
export const updateFolder = (id, folderData) => api.put(`/folders/${id}`, folderData);
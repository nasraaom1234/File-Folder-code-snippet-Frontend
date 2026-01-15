import api from './axios';

export const createSnippet = (snippetData) => api.post('/snippets', snippetData);
export const getSnippets = () => api.get('/snippets');
export const updateSnippet = (id, snippetData) => api.put(`/snippets/${id}`, snippetData);
export const deleteSnippet = (id) => api.delete(`/snippets/${id}`);

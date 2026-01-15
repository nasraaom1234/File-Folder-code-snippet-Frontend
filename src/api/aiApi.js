import api from './axios';

export const askAI = (prompt, language) => api.post('/ai/chat', { prompt, language });
export const explainCode = (code, language) => api.post('/ai/explain', { code, language });
export const improveCode = (code, language) => api.post('/ai/chat', {
    prompt: `Improve the Following Code:\n\n${code}`,
    language
});

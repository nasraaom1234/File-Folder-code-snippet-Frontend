import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import AIChat from '../components/ai/AIChat';

const AI = () => {
    const [mode, setMode] = React.useState('chat');

    return (
        <PageWrapper>
            <div className="animate-fade-in max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">AI Assistant</h1>
                        <p className="text-gray-400 text-sm">Your intelligent coding companion</p>
                    </div>
                    <div className="flex bg-dark-800 p-1 rounded-xl border border-white/5">
                        <button
                            onClick={() => setMode('chat')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'chat' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            Chat
                        </button>
                        <button
                            onClick={() => setMode('explain')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'explain' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            Explain Code
                        </button>
                        <button
                            onClick={() => setMode('improve')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'improve' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            Improve Code
                        </button>
                    </div>
                </div>

                <div className="flex-1 min-h-0">
                    <AIChat mode={mode} />
                </div>
            </div>
        </PageWrapper>
    );
};

export default AI;

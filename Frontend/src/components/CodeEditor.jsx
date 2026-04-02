import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ code, onChange, language = "javascript", onLanguageChange }) => {
    return (
        <div className="h-full flex flex-col bg-bg-primary border-l border-border-color">
            <div className="h-12 bg-bg-secondary border-b border-border-color flex items-center px-4 justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-secondary">Language:</span>
                    <select
                        value={language}
                        onChange={(e) => onLanguageChange(e.target.value)}
                        className="bg-bg-tertiary text-text-primary text-sm rounded px-2 py-1 border border-border-color focus:outline-none focus:border-accent-primary transition-colors cursor-pointer"
                    >
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="java">Java</option>
                        <option value="cpp">C++</option>
                    </select>
                </div>
                <div className="text-xs text-text-secondary">AUTO-SAVED</div>
            </div>
            <div className="flex-1 overflow-hidden pt-2">
                <Editor
                    height="100%"
                    language={language === 'cpp' ? 'cpp' : language === 'java' ? 'java' : language === 'python' ? 'python' : 'javascript'}
                    value={code}
                    onChange={onChange}
                    theme="vs-dark"
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        padding: { top: 16, bottom: 16 },
                        fontFamily: "'Fira Code', 'Consolas', monospace",
                        fontLigatures: true,
                    }}
                />
            </div>
        </div>
    );
};

export default CodeEditor;

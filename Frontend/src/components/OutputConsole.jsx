import React, { useState } from 'react';

const OutputConsole = ({ output, status }) => {
    const [activeTab, setActiveTab] = useState('output');

    return (
        <div className="flex flex-col h-full bg-bg-primary border-t border-white/5 font-mono text-sm">
            <div className="flex bg-bg-secondary border-b border-white/5">
                <button
                    className={`px-4 py-2 transition-colors border-t-2 ${activeTab === 'output' ? 'text-text-primary border-accent-primary bg-bg-primary' : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-bg-tertiary'}`}
                    onClick={() => setActiveTab('output')}
                >
                    Output
                </button>
                <button
                    className={`px-4 py-2 transition-colors border-t-2 ${activeTab === 'testcase' ? 'text-text-primary border-accent-primary bg-bg-primary' : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-bg-tertiary'}`}
                    onClick={() => setActiveTab('testcase')}
                >
                    Test Cases
                </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
                {activeTab === 'output' && (
                    <div className="space-y-2">
                        {status && (
                            <div className={`text-xs uppercase tracking-wider font-bold mb-2 ${status === 'Accepted' ? 'text-success' : 'text-error'}`}>
                                {status}
                            </div>
                        )}
                        {output ? (
                            <pre className="text-text-secondary whitespace-pre-wrap">{output}</pre>
                        ) : (
                            <div className="text-text-secondary opacity-50 italic">Run your code to see output</div>
                        )}
                    </div>
                )}
                {activeTab === 'testcase' && (
                    <div className="text-text-secondary space-y-4">
                        {/* Mock Test Case UI */}
                        <div>
                            <div className="text-xs uppercase mb-2 opacity-50">Input</div>
                            <div className="bg-bg-tertiary p-3 rounded-lg border border-white/5 text-text-primary">nums = [2,7,11,15], target = 9</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase mb-2 opacity-50">Expected Output</div>
                            <div className="bg-bg-tertiary p-3 rounded-lg border border-white/5 text-text-primary">[0,1]</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OutputConsole;

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Split from 'react-split';
import ProblemDescription from '../components/ProblemDescription';
import CodeEditor from '../components/CodeEditor';
import OutputConsole from '../components/OutputConsole';
import { problems } from '../utils/mockData';
import '../styles/Split.css'; // We'll create this for split gutter styling

const ProblemPage = () => {
    const { id } = useParams();
    const problem = problems.find(p => p.id === parseInt(id));
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState(problem?.templates?.[language] || "// Write your code here");
    const [output, setOutput] = useState(null);
    const [status, setStatus] = useState(null);
    const [isConsoleOpen, setIsConsoleOpen] = useState(false);

    React.useEffect(() => {
        if (problem) {
            setCode(problem.templates?.[language] || "// Write your code here");
            setOutput(null);
            setStatus(null);
            setIsConsoleOpen(false);
        }
    }, [problem, language]);

    const handleRun = () => {
        setIsConsoleOpen(true);
        setStatus("Running...");
        setTimeout(() => {
            setStatus("Accepted");
            setOutput(`Runtime: 56 ms\nMemory Usage: 42.1 MB\n\nStdout:\n[0, 1]`);
        }, 1000);
    };

    const handleSubmit = () => {
        setIsConsoleOpen(true);
        setStatus("Pending...");
        setTimeout(() => {
            setStatus("Accepted");
            setOutput("All test cases passed!\nFaster than 85% of submissions.");
        }, 1500);
    };

    if (!problem) return <div className="text-white p-4">Problem not found</div>;

    return (
        <div className="h-[calc(100vh-64px)] overflow-hidden bg-bg-primary">
            <Split
                className="split flex h-full"
                sizes={[50, 50]}
                minSize={300}
                gutterSize={8}
                snapOffset={30}
            >
                <div className="h-full overflow-hidden">
                    <ProblemDescription problem={problem} />
                </div>
                <div className="h-full overflow-hidden flex flex-col relative">
                    <div className="flex-1 overflow-hidden">
                        <CodeEditor
                            code={code}
                            onChange={(value) => setCode(value)}
                            language={language}
                            onLanguageChange={setLanguage}
                        />
                    </div>

                    <div className="bg-bg-secondary border-t border-border-color p-2 flex justify-end gap-2">
                        <button
                            onClick={() => setIsConsoleOpen(!isConsoleOpen)}
                            className="px-4 py-1.5 rounded bg-bg-tertiary text-text-secondary hover:text-text-primary text-sm font-medium mr-auto"
                        >
                            Console {isConsoleOpen ? '▼' : '▲'}
                        </button>
                        <button onClick={handleRun} className="px-5 py-1.5 rounded bg-bg-tertiary text-text-primary hover:bg-opacity-80 font-medium text-sm transition-colors">Run</button>
                        <button onClick={handleSubmit} className="px-5 py-1.5 rounded bg-success text-bg-primary hover:opacity-90 font-medium text-sm transition-colors">Submit</button>
                    </div>

                    {isConsoleOpen && (
                        <div className="h-1/3 min-h-[200px] border-t border-border-color animate-slide-up">
                            <OutputConsole output={output} status={status} />
                        </div>
                    )}
                </div>
            </Split>
        </div>
    );
};

export default ProblemPage;

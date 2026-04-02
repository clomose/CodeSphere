import React from 'react';

const ProblemDescription = ({ problem }) => {
    if (!problem) return <div className="p-8 text-text-secondary text-lg">Loading...</div>;

    return (
        <div className="h-full overflow-y-auto p-8 bg-bg-primary text-text-primary scrollbar-thin scrollbar-thumb-bg-tertiary">
            <div className="mb-8 border-b border-white/10 pb-6">
                <h1 className="text-3xl font-extrabold mb-4 text-text-primary tracking-tight">{problem.id}. {problem.title}</h1>
                <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${problem.difficulty === 'Easy' ? 'bg-success/10 text-success border border-success/20' :
                    problem.difficulty === 'Medium' ? 'bg-[var(--color-accent-secondary)]/10 text-[var(--color-accent-secondary)] border border-[var(--color-accent-secondary)]/20' :
                        'bg-error/10 text-error border border-error/20'
                    }`}>
                    {problem.difficulty}
                </div>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-text-secondary">
                <p className="leading-relaxed mb-8">
                    {problem.description}
                </p>

                {/* Examples could go here if we had them in the mock data */}
                <div className="bg-bg-secondary/50 p-6 rounded-xl border border-white/5 my-6 backdrop-blur-sm">
                    <p className="font-bold text-text-primary mb-3">Example 1:</p>
                    <code className="block rounded-lg bg-bg-tertiary p-4 text-sm font-mono text-text-primary border border-white/5 shadow-inner">
                        <span className="text-text-secondary">Input:</span> nums = [2,7,11,15], target = 9<br />
                        <span className="text-text-secondary">Output:</span> [0,1]<br />
                        <span className="text-text-secondary">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].
                    </code>
                </div>
            </div>
        </div>
    );
};

export default ProblemDescription;

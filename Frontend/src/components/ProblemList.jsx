import React from 'react';
import { Link } from 'react-router-dom';
import { problems } from '../utils/mockData';

const ProblemList = () => {
    return (
        <div className="max-w-6xl mx-auto p-8 pt-12">
            <div className="mb-10 text-center">
                <h2 className="text-4xl font-extrabold text-text-primary mb-4">Master Your Coding Skills</h2>
                <p className="text-text-secondary text-lg">Curated problems to help you ace your technical interviews.</p>
            </div>
            <div className="glass rounded-xl overflow-hidden shadow-2xl">
                <div className="grid grid-cols-12 gap-4 p-5 border-b border-white/5 bg-bg-secondary/50 text-text-secondary font-semibold uppercase tracking-wider text-xs">
                    <div className="col-span-1 text-center">Status</div>
                    <div className="col-span-6">Title</div>
                    <div className="col-span-3">Difficulty</div>
                    <div className="col-span-2 text-right">Action</div>
                </div>
                {problems.map((problem) => (
                    <div key={problem.id} className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 last:border-0 glass-hover items-center group">
                        <div className="col-span-1 flex justify-center">
                            <span className="w-2.5 h-2.5 rounded-full bg-border-color group-hover:bg-accent-secondary transition-colors"></span>
                        </div>
                        <div className="col-span-6 font-medium">
                            <Link to={`/problem/${problem.id}`} className="text-text-primary group-hover:text-accent-primary transition-colors text-lg">
                                {problem.id}. {problem.title}
                            </Link>
                        </div>
                        <div className="col-span-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${problem.difficulty === 'Easy' ? 'bg-success/20 text-success' :
                                    problem.difficulty === 'Medium' ? 'bg-accent-secondary/20 text-accent-secondary' : 'bg-error/20 text-error'
                                }`}>
                                {problem.difficulty}
                            </span>
                        </div>
                        <div className="col-span-2 text-right">
                            <Link to={`/problem/${problem.id}`} className="inline-block px-4 py-1.5 rounded-lg border border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-white transition-all text-sm font-semibold opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                                Solve
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProblemList;

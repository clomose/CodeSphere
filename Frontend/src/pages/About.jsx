import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto p-8 pt-16 text-text-primary">
            <h1 className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">About CodeSphere</h1>
            <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                CodeSphere is a next-generation coding platform designed to help developers master algorithms and data structures.
            </p>
            <div className="glass p-8 rounded-2xl shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-text-primary">Features</h2>
                <ul className="space-y-4 text-text-secondary text-lg">
                    <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-accent-primary"></span>
                        Extensive collection of coding problems
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-accent-secondary"></span>
                        Powerful online code editor with syntax highlighting
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-success"></span>
                        Real-time code execution and testing
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-accent-primary"></span>
                        Premium dark mode interface with glassmorphism
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default About;

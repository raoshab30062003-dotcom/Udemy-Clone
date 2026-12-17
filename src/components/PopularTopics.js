import React from 'react';
import { ChevronRight } from 'lucide-react';

const PopularTopics = () => {
  const topics = [
    "Python",
    "Artificial Intelligence (AI)",
    "Unreal Engine",
    "Java",
    "React JS",
    "AI Agents & Agentic AI",
    "Web Development",
    "Data Science",
    "Claude Code",
    "C# (programming language)"
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <h2 className="text-2xl font-bold text-[#1c1d1f] mb-6">Popular topics</h2>

      <div className="relative group">
        {/* Responsive Grid: 
            - 1 col on very small screens
            - 2 cols on small screens (sm)
            - 3 cols on medium (md)
            - 5 cols on large (lg) as per image
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {topics.map((topic, index) => (
            <button
              key={index}
              className="flex items-center justify-center text-center p-4 border border-gray-300 font-bold text-[#1c1d1f] hover:bg-gray-50 transition-colors min-h-[64px] text-sm md:text-base bg-white"
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Floating Arrow Button (visible on desktop) */}
        <button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow-lg hover:bg-gray-50 transition-all hidden lg:flex items-center justify-center z-10">
          <ChevronRight size={20} className="text-gray-900" />
        </button>
      </div>
    </section>
  );
};

export default PopularTopics;
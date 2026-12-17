import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedCarousel = () => {
  const featuredData = [
    {
      id: 1,
      title: "AI Coder: Vibe Coder to Agentic Engineer in 3 Weeks",
      description: "The Complete Course on Coding Agents: Claude Code, Copilot, Codex, Cursor, Antigravity - Skills, MCP, Plugins, Subagents",
      instructor: "Ligency and 1 other",
      lastUpdated: "February 2026",
      duration: "16 total hours",
      lectures: "93 lectures",
      level: "All Levels",
      rating: "4.8",
      reviews: "921",
      price: "519",
      oldPrice: "799",
      image: "https://placehold.co/800x450/e67e22/white?text=AI+Coder+Engineering",
      badge: "Highest Rated"
    },
    {
      id: 2,
      title: "The Ultimate Next.js 15 & React 19 Design Systems Course",
      description: "Build production-ready design systems with Tailwind CSS, Framer Motion, and Radix UI. Master Server Actions and PPR.",
      instructor: "Dr. Angela Yu",
      lastUpdated: "March 2026",
      duration: "24.5 total hours",
      lectures: "156 lectures",
      level: "Intermediate",
      rating: "4.9",
      reviews: "12,402",
      price: "519",
      oldPrice: "3,499",
      image: "https://placehold.co/800x450/3b82f6/white?text=Next.js+15+Mastery",
      badge: "Bestseller"
    },
    {
      id: 3,
      title: "Large Language Models (LLMs) for Production with LangChain",
      description: "Deploy LLMs to production. Master RAG, Fine-tuning, Vector Databases (Pinecone/Milvus), and Prompt Engineering at scale.",
      instructor: "Ed Donner",
      lastUpdated: "January 2026",
      duration: "12 total hours",
      lectures: "84 lectures",
      level: "Advanced",
      rating: "4.7",
      reviews: "4,580",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/800x450/8b5cf6/white?text=LLM+in+Production",
      badge: "Hot & New"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Logic to move to the next slide
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === featuredData.length - 1 ? 0 : prev + 1));
  };

  // Logic to move to the previous slide
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? featuredData.length - 1 : prev - 1));
  };

  const course = featuredData[currentIndex];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-sans select-none">
      <h2 className="text-2xl font-bold text-[#1c1d1f] mb-1">Featured courses</h2>
      <p className="text-gray-600 mb-6">Many learners enjoyed this highly rated course for its engaging content.</p>

      <div className="relative group">
        {/* Main Card Container with Transition */}
        <div key={currentIndex} className="border border-gray-200 p-6 flex flex-col md:flex-row gap-8 items-start animate-in fade-in duration-500">
          
          {/* Left: Image Section */}
          <div className="w-full md:w-2/5 shrink-0">
            <div className="relative aspect-video overflow-hidden shadow-sm">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Content Section */}
          <div className="w-full md:w-3/5 flex flex-col h-full min-h-[250px]">
            <h3 className="text-2xl font-bold text-[#1c1d1f] mb-2 leading-tight">
              {course.title}
            </h3>
            <p className="text-gray-700 text-sm mb-2 line-clamp-2">
              {course.description}
            </p>
            <p className="text-xs text-gray-500 mb-2">
              By <span className="underline cursor-pointer text-indigo-700">{course.instructor}</span>
            </p>

            {/* Meta Info Row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3 text-gray-600">
              <p>Updated <span className="font-bold text-green-800">{course.lastUpdated}</span></p>
              <p>{course.duration}</p>
              <p>{course.lectures}</p>
              <p>{course.level}</p>
            </div>

            {/* Rating Row */}
            <div className="flex items-center gap-1 mb-6">
              <span className="font-bold text-sm text-[#b4690e]">{course.rating}</span>
              <div className="flex text-[#b4690e]">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < Math.floor(course.rating) ? "currentColor" : "none"} 
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">({course.reviews})</span>
              <span className="ml-2 bg-[#f3ca8c] text-[#593d10] text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">
                {course.badge}
              </span>
            </div>

            {/* Pricing */}
            <div className="flex items-center gap-2 mt-auto">
              <span className="text-2xl font-bold">₹{course.price}</span>
              <span className="text-sm text-gray-500 line-through">₹{course.oldPrice}</span>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Buttons - Hidden on mobile, visible on LG hover */}
        <button 
          className="absolute left-[-22px] top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow-xl hover:bg-gray-900 hover:text-white transition-all z-10 hidden lg:flex items-center justify-center"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button 
          className="absolute right-[-22px] top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow-xl hover:bg-gray-900 hover:text-white transition-all z-10 hidden lg:flex items-center justify-center"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators (Dots) for mobile/tablet */}
      <div className="flex justify-center gap-2 mt-6 lg:hidden">
        {featuredData.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-2 w-2 rounded-full transition-all ${currentIndex === idx ? 'bg-black w-4' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedCarousel;
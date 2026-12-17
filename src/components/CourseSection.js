import React from 'react';
import { Star, ChevronRight, CheckCircle } from 'lucide-react'; // Using Lucide for the icons

const CourseSection = () => {
  // Mock data array to represent the items in the image
  const courses = [
    {
      id: 1,
      title: "100 Days of Code™: The Complete Python Pro Bootcamp",
      instructor: "Dr. Angela Yu, Developer and Lead Instructor",
      rating: "4.7",
      reviews: "415,961",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/600x400/3b82f6/white?text=Python+Bootcamp" 
    },
    {
      id: 2,
      title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
      instructor: "Ligency, Ed Donner",
      rating: "4.7",
      reviews: "30,123",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/600x400/f59e0b/white?text=AI+Core+Track"
    },
    {
      id: 3,
      title: "AI Engineer Agentic Track: The Complete Agent & MCP Course",
      instructor: "Ed Donner, Ligency",
      rating: "4.7",
      reviews: "33,459",
      price: "519",
      oldPrice: "799",
      image: "https://placehold.co/600x400/ec4899/white?text=Agentic+Track"
    },
    {
      id: 4,
      title: "The Complete Full-Stack Web Development Bootcamp",
      instructor: "Dr. Angela Yu, Developer and Lead Instructor",
      rating: "4.7",
      reviews: "466,125",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/600x400/6366f1/white?text=Web+Development"
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8 font-sans text-[#1c1d1f]">
      {/* Title and Subtitle */}
      <h1 className="text-4xl font-semibold mb-4 pb-4">Development Courses</h1>
      <h2 className="text-2xl font-semibold mb-2">Courses to get you started</h2>
      <p className="text-gray-600 mb-6">Explore courses from experienced, real-world experts.</p>

      {/* Tabs Row */}
      <div className="flex gap-8 border-b border-gray-200 mb-8 text-sm font-bold text-gray-500">
        <button className="pb-3 border-b-2 border-black text-black">Most popular</button>
        <button className="pb-3 hover:text-black transition-colors">New</button>
        <button className="pb-3 hover:text-black transition-colors">Trending</button>
      </div>

      {/* Grid Container */}
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {courses.map((course) => (
            <div key={course.id} className="group cursor-pointer flex flex-col h-full">
              {/* Image Thumbnail */}
              <div className="relative aspect-video mb-2 overflow-hidden border border-gray-200">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h3 className="font-bold text-base leading-snug mb-1 line-clamp-2 min-h-[2.5rem]">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-600 mb-1 truncate">
                  {course.instructor}
                </p>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-sm font-bold text-[#b4690e]">{course.rating}</span>
                  <div className="flex text-[#b4690e]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({course.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold text-base">₹{course.price}</span>
                  <span className="text-sm text-gray-500 line-through">₹{course.oldPrice}</span>
                </div>

                {/* Badges */}
                <div className="flex gap-2 mt-auto">
                  <span className="bg-[#a435f0] text-white text-[10px] font-bold px-2 py-1 rounded-sm flex items-center gap-1">
                    <CheckCircle size={10} /> Premium
                  </span>
                  <span className="bg-[#eceb98] text-[#3d3c0a] text-[10px] font-bold px-2 py-1 rounded-sm">
                    Bestseller
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Scroll Button (Visible on Desktop) */}
        <button className="absolute -right-5 top-1/4 hidden lg:flex bg-white border border-gray-300 rounded-full p-3 shadow-lg hover:bg-gray-50">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default CourseSection;
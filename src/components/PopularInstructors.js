import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const PopularInstructors = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const instructors = [
    {
      id: 1,
      name: "Dr. Angela Yu, Developer and Lead...",
      topics: "Python, Data Science",
      rating: "4.7",
      students: "3,403,864",
      courses: "8",
      image: "https://placehold.co/100x100/png?text=Angela"
    },
    {
      id: 2,
      name: "Ligency",
      topics: "Large Language Models (LLM), AI Agents & Agentic...",
      rating: "4.6",
      students: "3,682,062",
      courses: "130",
      image: "https://placehold.co/100x100/png?text=Ligency"
    },
    {
      id: 3,
      name: "Academind by Maximilian...",
      topics: "React JS, Claude Code",
      rating: "4.6",
      students: "3,503,691",
      courses: "50",
      image: "https://placehold.co/100x100/png?text=Max"
    },
    {
      id: 4,
      name: "Rahul Shetty Academy",
      topics: "Automation Testing, Microsoft Playwright",
      rating: "4.6",
      students: "1,146,976",
      courses: "40",
      image: "https://placehold.co/100x100/png?text=Rahul"
    },
    // Adding 2 more so the carousel has a reason to slide
    {
      id: 5,
      name: "Jonas Schmedtmann",
      topics: "Web Design, JavaScript",
      rating: "4.7",
      students: "1,800,000",
      courses: "12",
      image: "https://placehold.co/100x100/png?text=Jonas"
    },
    {
      id: 6,
      name: "Jose Portilla",
      topics: "Python for Data Science",
      rating: "4.6",
      students: "2,500,000",
      courses: "45",
      image: "https://placehold.co/100x100/png?text=Jose"
    }
  ];

  const nextSlide = () => {
    // Moves by 1 card at a time. Stop at the end of the array.
    if (currentIndex < instructors.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back to start
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(instructors.length - 1); // Loop to end
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-sans overflow-hidden">
      <h2 className="text-2xl font-bold text-[#1c1d1f] mb-1">Popular Instructors</h2>
      <p className="text-gray-600 mb-8">These real-world experts are highly rated by learners like you.</p>

      <div className="relative group">
        {/* The "Window" */}
        <div className="overflow-hidden">
          {/* The "Track" */}
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * (100 / 1)}%)` }} 
            /* On desktop, we want to show 4. On mobile, we show 1. 
               The math below adjusts for responsive widths. */
          >
            {instructors.map((instructor) => (
              <div 
                key={instructor.id} 
                className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2"
              >
                <div className="border border-gray-200 p-4 flex items-start gap-4 hover:bg-gray-50 cursor-pointer transition-colors h-full bg-white">
                  <div className="w-16 h-16 shrink-0">
                    <img 
                      src={instructor.image} 
                      alt={instructor.name} 
                      className="w-full h-full rounded-full object-cover border border-gray-100"
                    />
                  </div>

                  <div className="flex flex-col overflow-hidden">
                    <h3 className="font-bold text-[#1c1d1f] text-sm leading-tight truncate mb-1">
                      {instructor.name}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2 truncate">
                      {instructor.topics}
                    </p>
                    
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-sm font-bold">{instructor.rating}</span>
                      <Star size={12} fill="#b4690e" className="text-[#b4690e]" />
                      <span className="text-[11px] text-gray-500">Rating</span>
                    </div>

                    <p className="text-xs font-bold text-[#1c1d1f]">
                      {instructor.students} <span className="font-normal text-gray-600">students</span>
                    </p>
                    <p className="text-xs font-bold text-[#1c1d1f]">
                      {instructor.courses} <span className="font-normal text-gray-600">courses</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          className="absolute -left-5 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow-xl hover:bg-black hover:text-white transition-all z-10 flex items-center justify-center"
        >
          <ChevronLeft size={20} />
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow-xl hover:bg-black hover:text-white transition-all z-10 flex items-center justify-center"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default PopularInstructors;
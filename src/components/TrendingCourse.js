import React, { useRef, useState } from "react";

const courses = [
  { id: 1, title: "Claude Code - The Practical Guide", author: "Academind by Maximilian Schwarzmüller", rating: "4.6", reviews: "1,779", price: "₹409", oldPrice: "₹799", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=400", badge: "Bestseller", updated: "March 2026", points: ["Master Claude AI for coding", "Build real-world projects", "Workflow optimization"] },
  { id: 2, title: "Learn GenAI & AI Agents for Testing", author: "Rahul Shetty Academy", rating: "4.5", reviews: "14,007", price: "₹469", oldPrice: "₹2,999", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400", badge: "Bestseller", updated: "Feb 2026", points: ["AI Agents for QA", "Selenium with Copilot", "Test automation strategy"] },
  { id: 3, title: "ChatGPT: Complete ChatGPT Course For Work 2026", author: "Steve Ballinger, MBA", rating: "4.5", reviews: "125,968", price: "₹589", oldPrice: "₹4,029", image: "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&q=80&w=400", badge: "Bestseller", updated: "Jan 2026", points: ["Prompt Engineering", "Business Automation", "Content Creation"] },
  { id: 4, title: "AI Automation: Build LLM Apps with n8n", author: "Arnold Oberleiter", rating: "4.6", reviews: "8,120", price: "₹469", oldPrice: "₹799", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400", badge: "", updated: "March 2026", points: ["No-code AI apps", "n8n Workflows", "API integrations"] },
];

const TrendingCarousel = () => {
  const carouselRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full px-4 md:px-6 py-6 md:py-10 max-w-7xl mx-auto relative group">
      <h1 className="text-xl md:text-2xl font-bold mb-6">Trending courses</h1>

      <button onClick={() => scroll("left")} className="hidden md:flex absolute left-[-20px] top-1/2 z-40 bg-white border border-gray-200 text-gray-800 w-12 h-12 items-center justify-center rounded-full shadow-xl -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">❮</button>

      <div 
        ref={carouselRef}
        className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4"
        style={{ overflowY: 'visible' }} 
      >
        {courses.map((course, index) => {
          // Logic: If it's one of the last two items, show popover on the left
          const isLastItems = index >= courses.length - 2;

          return (
            <div
              key={course.id}
              className="relative"
              onMouseEnter={() => setHoveredId(course.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Main Card */}
              <div className="min-w-[200px] max-w-[200px] md:min-w-[280px] md:max-w-[280px] snap-start bg-white shadow-sm hover:shadow-md transition-shadow rounded-lg p-2 border border-gray-100 cursor-pointer">
                <img src={course.image} alt={course.title} className="w-full h-28 md:h-40 object-cover rounded" />
                <div className="mt-2">
                  <p className="font-semibold text-[13px] md:text-[15px] leading-tight line-clamp-2 h-8 md:h-10">{course.title}</p>
                  <p className="text-[11px] md:text-sm text-gray-600 mt-1 truncate">{course.author}</p>
                  <div className="flex items-center gap-1 mt-1 text-sm">
                    <span className="font-bold text-[#b4690e]">{course.rating}</span>
                    <span className="text-yellow-500">★★★★★</span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-bold text-[15px] md:text-[17px]">{course.price}</span>
                  </div>
                </div>
              </div>

              {/* Side Popover */}
              {hoveredId === course.id && (
                <div 
                  className={`hidden lg:block absolute top-0 z-50 w-[330px] bg-white border border-gray-200 shadow-2xl p-6 rounded-sm animate-in fade-in slide-in-from-top-1 duration-200
                    ${isLastItems ? "right-full mr-4" : "left-full ml-4"}`}
                >
                  <h3 className="font-bold text-lg leading-tight mb-1">{course.title}</h3>
                  <p className="text-green-700 text-xs font-semibold mb-3">Updated {course.updated}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {course.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span>✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-[#a435f0] text-white py-3 rounded-sm font-bold hover:bg-[#8710d8] transition text-sm mb-3">
                    Add to cart
                  </button>
                  
                  {/* Arrow Pointing to Card */}
                  <div className={`absolute top-10 w-4 h-4 bg-white border-t border-l border-gray-200 rotate-[-45deg] 
                    ${isLastItems ? "right-[-9px] rotate-[135deg]" : "left-[-9px]"}`}>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button onClick={() => scroll("right")} className="hidden md:flex absolute right-[-20px] top-1/2 z-40 bg-white border border-gray-200 text-gray-800 w-12 h-12 items-center justify-center rounded-full shadow-xl -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">❯</button>
    </div>
  );
};

export default TrendingCarousel;
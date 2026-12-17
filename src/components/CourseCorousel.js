import React, { useRef, useState } from "react";

const courses = [
  { id: 1, title: "100 Days of Code™: The Complete Python Pro...", author: "Dr. Angela Yu", rating: "4.7", price: "₹429", oldPrice: "₹3,199", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400", badge: "Bestseller", updated: "March 2026", points: ["Master Python by building 100 projects", "Data Science & Machine Learning", "Web Development with Flask/Django"] },
  { id: 2, title: "Python Basics Course", author: "Mumshad Mannambeth", rating: "4.5", price: "₹469", oldPrice: "₹2,719", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400", badge: "Premium", updated: "Feb 2026", points: ["Understand Python syntax", "Working with loops and logic", "Basic Automation scripts"] },
  { id: 3, title: "Python for Beginners: Learn Python Programming...", author: "Jason Cannon", rating: "4.6", price: "₹529", oldPrice: "₹3,829", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400", badge: "Premium", updated: "Jan 2026", points: ["No prior experience required", "Hands-on coding exercises", "File handling and error catching"] },
  { id: 4, title: "Python and Django Full Stack Web Developer Bootcamp", author: "Jose Portilla", rating: "4.5", price: "₹559", oldPrice: "₹4,229", image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=400", badge: "Premium", updated: "March 2026", points: ["HTML/CSS/Bootstrap 4", "Javascript & jQuery", "Back-end with Django"] },
  { id: 5, title: "Python Programming: Learn from Scratch", author: "Shahzad Khan", rating: "4.6", price: "₹429", oldPrice: "₹799", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400", badge: "Premium", updated: "Feb 2026", points: ["Object Oriented Programming", "Logic building", "Algorithm basics"] },
];

const CourseCarousel = () => {
  const scrollRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="z-10 w-full px-4 md:px-6 py-10 max-w-7xl mx-auto">
      <h1 className="text-xl md:text-3xl font-bold mb-2">What to learn next</h1>
      <h2 className="text-lg md:text-xl font-semibold mb-4">Recommended for you</h2>

      <div 
        ref={scrollRef}
        className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory py-6"
        style={{ overflowY: 'visible' }} // Allows side popovers to be seen
      >
        {courses.map((course, index) => {
          // Flip logic: if it's the 4th or 5th item, show popover on the left
          const showOnLeft = index >= 3;

          return (
            <div
              key={course.id}
              className="relative"
              onMouseEnter={() => setHoveredId(course.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Card Body */}
              <div className="min-w-[200px] max-w-[200px] md:min-w-[280px] md:max-w-[280px] snap-start bg-white shadow-sm border border-gray-100 rounded-lg p-2 cursor-pointer hover:bg-gray-50 transition-colors">
                <img src={course.image} alt={course.title} className="w-full h-28 md:h-40 object-cover rounded" />

                <div className="mt-2">
                  <p className="font-semibold text-[13px] md:text-[15px] leading-tight line-clamp-2 h-10">
                    {course.title}
                  </p>
                  <p className="text-[11px] md:text-sm text-gray-600 truncate">{course.author}</p>

                  <div className="flex items-center gap-1 mt-1">
                    <span className="font-semibold text-xs md:text-base">{course.rating}</span>
                    <span className="text-yellow-500 text-[10px] md:text-sm">★★★★★</span>
                  </div>

                  <div className="mt-1">
                    <span className="font-bold text-[15px] md:text-[17px]">{course.price}</span>
                    <span className="line-through text-gray-500 ml-2 text-[11px] md:text-sm">{course.oldPrice}</span>
                  </div>

                  <span className={`inline-block mt-2 text-white text-[9px] md:text-xs px-2 py-1 rounded font-bold ${course.badge === 'Bestseller' ? 'bg-[#eceb98] text-[#3d3c0a]' : 'bg-purple-600'}`}>
                    {course.badge}
                  </span>
                </div>
              </div>

              {/* Side Hover Popover (Desktop Only) */}
              {hoveredId === course.id && (
                <div 
                  className={`hidden lg:block absolute top-0 z-50 w-[330px] bg-white border border-gray-200 shadow-2xl p-6 rounded-sm animate-in fade-in zoom-in duration-200
                    ${showOnLeft ? "right-full mr-5" : "left-full ml-5"}`}
                >
                  <h3 className="font-bold text-lg leading-tight mb-1">{course.title}</h3>
                  <p className="text-green-700 text-xs font-semibold mb-3">Updated {course.updated}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {course.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-gray-400">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-[#a435f0] text-white py-3 rounded-sm font-bold hover:bg-[#8710d8] transition text-sm">
                      Add to cart
                    </button>
                    <button className="w-12 h-12 border border-black rounded-full flex items-center justify-center hover:bg-gray-100 transition text-xl">
                      ♡
                    </button>
                  </div>

                  {/* Indicator Arrow */}
                  <div className={`absolute top-12 w-4 h-4 bg-white border-t border-l border-gray-200 
                    ${showOnLeft ? "right-[-9px] rotate-[135deg]" : "left-[-9px] rotate-[-45deg]"}`}>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseCarousel;
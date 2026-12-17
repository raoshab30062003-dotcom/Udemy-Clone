import React, { useRef, useState } from 'react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi'; 

const RecommendedTopics = () => {
  const scrollRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const topics = [
    { title: 'Python Scripting', desc: 'Automate tasks and handle data with Python scripts.' },
    { title: 'Meditation', desc: 'Reduce stress and improve focus through practice.' },
    { title: 'Python', desc: 'The world\'s most popular programming language.' },
    { title: 'Yoga', desc: 'Improve flexibility and strength with physical postures.' },
    { title: 'Python Game Development', desc: 'Build games using Pygame and Arcade.' },
    { title: 'Time Management', desc: 'Learn to prioritize and get more done.' },
    { title: 'JavaScript', desc: 'Power the web with interactive development.' },
    { title: 'Personal Productivity', desc: 'Optimize your daily habits.' },
    { title: 'Web Development', desc: 'Master HTML, CSS, and modern frameworks.' },
    { title: 'Management Skills', desc: 'Lead teams effectively and deliver results.' },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      // Shorter scroll distance for mobile, larger for desktop
      const scrollAmount = window.innerWidth < 768 ? 200 : 450;
      scrollRef.current.scrollBy({ 
        left: direction === "left" ? -scrollAmount : scrollAmount, 
        behavior: "smooth" 
      });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-10 bg-white">
      <h2 className="text-[20px] md:text-[24px] font-bold text-[#1c1d1f] mb-6 leading-tight">
        Topics recommended for you
      </h2>

      <div className="relative group">
        {/* LEFT BUTTON: Visible on all screens */}
        <button 
          onClick={() => scroll("left")}
          className="absolute left-[-10px] md:left-[-22px] top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-300 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full shadow-lg hover:bg-gray-50 transition-all active:scale-95"
        >
          <FiChevronLeft className="text-black w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex flex-col gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4 px-2"
          style={{ overflowY: 'visible' }} 
        >
          {/* Row 1 */}
          <div className="flex gap-3">
            {topics.slice(0, 5).map((topic, index) => (
              <TopicCard 
                key={index} 
                topic={topic} 
                index={index} 
                hoveredIndex={hoveredIndex} 
                setHoveredIndex={setHoveredIndex} 
                isLast={index >= 3}
              />
            ))}
          </div>
          {/* Row 2 */}
          <div className="flex gap-3">
            {topics.slice(5, 10).map((topic, index) => (
              <TopicCard 
                key={index + 5} 
                topic={topic} 
                index={index + 5} 
                hoveredIndex={hoveredIndex} 
                setHoveredIndex={setHoveredIndex} 
                isLast={index >= 3}
              />
            ))}
          </div>
        </div>

        {/* RIGHT BUTTON: Visible on all screens */}
        <button 
          onClick={() => scroll("right")}
          className="absolute right-[-10px] md:right-[-22px] top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-300 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full shadow-lg hover:bg-gray-50 transition-all active:scale-95"
        >
          <FiChevronRight className="text-black w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
    </div>
  );
};

// Sub-component for individual cards to keep code clean
const TopicCard = ({ topic, index, hoveredIndex, setHoveredIndex, isLast }) => (
  <div
    className="relative"
    onMouseEnter={() => setHoveredIndex(index)}
    onMouseLeave={() => setHoveredIndex(null)}
  >
    <div className="snap-start border border-[#d1d7dc] bg-white rounded-sm flex items-center justify-center text-center px-4 py-3 min-w-[140px] md:min-w-[220px] h-[56px] md:h-[72px] cursor-pointer hover:bg-[#f7f9fa] transition-colors">
      <span className="text-[13px] md:text-[16px] font-bold text-[#1c1d1f] leading-tight line-clamp-2">
        {topic.title}
      </span>
    </div>

    {/* Side Popover - Hidden on touch devices/small screens to avoid UI clutter */}
    {hoveredIndex === index && (
      <div 
        className={`hidden lg:block absolute top-0 z-50 w-[280px] bg-white border border-gray-200 shadow-2xl p-5 rounded-sm animate-in fade-in zoom-in duration-150
          ${isLast ? "right-full mr-4" : "left-full ml-4"}`}
      >
        <h4 className="font-bold text-[#1c1d1f] mb-2">{topic.title}</h4>
        <p className="text-sm text-gray-600 mb-4">{topic.desc}</p>
        <button className="w-full bg-white border border-black text-black py-2 font-bold text-sm hover:bg-gray-50">
          Explore Topic
        </button>
        <div className={`absolute top-6 w-3 h-3 bg-white border-t border-l border-gray-200 
          ${isLast ? "right-[-7px] rotate-[135deg]" : "left-[-7px] rotate-[-45deg]"}`}>
        </div>
      </div>
    )}
  </div>
);

export default RecommendedTopics;
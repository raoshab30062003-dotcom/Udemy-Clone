import React, { useState } from 'react';
import { Star, Info, Filter, ChevronDown, Search } from 'lucide-react';

const DevelopmentCoursesPage = () => {
  // 1. Data State
  const initialCourses = [
    {
      id: 1,
      title: "The Complete Python Bootcamp From Zero to Hero in Python",
      description: "Learn Python like a Professional Start from the basics and go all the way to creating your own applications and games",
      instructor: "Jose Portilla, Pierian Training",
      rating: 4.6,
      reviews: "557,622",
      meta: "22.5 total hours • 170 lectures • All Levels",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/400x225/e11d48/white?text=Python+Hero",
      badge: "Premium"
    },
    {
      id: 2,
      title: "The Complete Full-Stack Web Development Bootcamp",
      description: "Become a Full-Stack Web Developer with just ONE course. HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps",
      instructor: "Dr. Angela Yu, Developer and Lead Instructor",
      rating: 4.7,
      reviews: "466,125",
      meta: "65 total hours • 474 lectures • All Levels",
      price: "519",
      oldPrice: "3,109",
      image: "https://placehold.co/400x225/4f46e5/white?text=Web+Bootcamp",
      badge: "Bestseller"
    },
    {
      id: 3,
      title: "Machine Learning A-Z™: AI, Python & R",
      description: "Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.",
      instructor: "Kirill Eremenko",
      rating: 4.2,
      reviews: "180,234",
      meta: "40 total hours • 220 lectures • Intermediate",
      price: "499",
      oldPrice: "2,500",
      image: "https://placehold.co/400x225/10b981/white?text=ML+A-Z",
      badge: "Premium"
    }
  ];

  // 2. Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);

  // 3. Filtering Logic
  const filteredCourses = initialCourses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = course.rating >= selectedRating;
    
    return matchesSearch && matchesRating;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 font-sans text-[#1c1d1f]">
      {/* Search Input Section */}
      <div className="relative mb-8 max-w-md">
        <input 
          type="text"
          placeholder="Search for courses..."
          className="w-full border-2 border-black p-3 pl-12 focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>

      <h1 className="text-3xl font-bold mb-6">All Development courses</h1>

      {/* Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-200 pb-4">
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-black px-4 py-3 font-bold text-sm bg-white">
            <Filter size={18} /> Filter
          </button>
          <span className="self-center font-bold text-gray-500 ml-4">
            {filteredCourses.length} results
          </span>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="border-t border-gray-200 py-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">Ratings</h2>
              {selectedRating > 0 && (
                <button 
                  onClick={() => setSelectedRating(0)}
                  className="text-xs text-purple-700 font-bold underline"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-3">
              {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="rating" 
                    className="w-4 h-4 accent-black"
                    checked={selectedRating === rating}
                    onChange={() => setSelectedRating(rating)}
                  />
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(rating) ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <span className={`text-sm ${selectedRating === rating ? 'font-bold' : 'text-gray-700'}`}>
                    {rating} & up
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Course List Display */}
        <div className="flex-grow flex flex-col gap-6">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div key={course.id} className="flex flex-col md:flex-row gap-4 border-b border-gray-200 pb-6 animate-in fade-in duration-300">
                <div className="w-full md:w-64 h-36 shrink-0 overflow-hidden border border-gray-200">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                </div>

                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-bold text-lg leading-tight mb-1">{course.title}</h3>
                    <div className="text-right">
                      <p className="font-bold text-lg">₹{course.price}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-[#b4690e]">{course.rating}</span>
                    <Star size={12} fill="#b4690e" className="text-[#b4690e]" />
                    <span className="text-xs text-gray-500">({course.reviews})</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center">
              <p className="text-xl font-bold text-gray-400">No courses match your search.</p>
              <button 
                onClick={() => {setSearchQuery(""); setSelectedRating(0);}}
                className="mt-4 text-purple-700 font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default DevelopmentCoursesPage;
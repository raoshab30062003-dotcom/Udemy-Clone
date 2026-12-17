import React, { useRef } from "react";

export default function AI_courses() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (direction === "left") {
      current.scrollBy({ left: -260, behavior: "smooth" });
    } else {
      current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  const courses = [
    {
      title: "AI for Writing and Communicating",
      img: "https://images.unsplash.com/photo-1581090700227-1e8b6b4f4c9b",
      course: "Course 4 of 7",
      time: "29 mins",
    },
    {
      title: "AI for Content Creation",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
      course: "Course 5 of 7",
      time: "26 mins",
    },
    {
      title: "AI for Data Analysis",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      course: "Course 6 of 7",
      time: "23 mins",
    },
    {
      title: "AI for App Building",
      img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
      course: "Course 7 of 7",
      time: "52 mins",
    },
  ];

  return (
    <div className="mx-8 mt-12">
      <h1 className="text-3xl font-semibold mb-8 text-gray-800">
        Learn AI with Google
      </h1>

      {/* Background Container */}
      <div className="relative rounded-xl p-5 flex gap-10 items-center overflow-hidden shadow-2xl bg-gradient-to-br from-[#0b3e4a] to-[#155e63]">

        {/* Decorative Layer */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_25%,transparent_25%)] opacity-30 pointer-events-none"></div>

        {/* LEFT CARD */}
        <div className="relative z-10 bg-[#f3f4f6] rounded-xl w-full h-full lg:w-[450px] h-[340px] p-6 flex flex-col justify-between shadow-md ">

          <img
            src="https://frontends.udemycdn.com/frontends-marketplace-experience/staticx/udemy/images/grow-with-google/google-logo.svg"
            alt="Google"
            className="w-24"
          />

          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 leading-snug">
              Google AI Professional Certificate
            </h3>

            <p className="text-gray-600 font-[400] text-sm mb-5">
              Build your AI fluency and get more done, faster.
            </p>

            <div className="flex flex-wrap gap-2 text-sm">
              <span className="border-1 border-gray-400 px-1.5 py-1 text-[14px] rounded-md text-gray-700">
                ⭐ 4.5
              </span>
              <span className="border-1 border-gray-400 px-1.5 py-1 text-[14px] rounded-md text-gray-700">
                232 ratings
              </span>
              <span className="border-1 border-gray-400 px-1.5 py-1 text-[14px] rounded-md text-gray-700">
                4 total hours
              </span>
              <span className="border-1 border-gray-400 px-1.5 py-1 text-[14px] rounded-md text-gray-700">
                7 courses
              </span>
            </div>
          </div>

          <button className="mt-4 border-1 border-[#6d28d2] text-[#6d28d2]  py-2 rounded-lg font-bold hover:bg-purple-600 hover:text-white transition">
            Learn more
          </button>
        </div>

        {/* LEFT ARROW */}
        <button
          onClick={() => scroll("left")}
          className="hidden lg:block absolute left-[370px] z-20 bg-white w-11 h-11 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
        >
          ❮
        </button>

        {/* CAROUSEL */}
        <div
          ref={scrollRef}
          className="hidden lg:flex relative z-10 flex gap-4 overflow-x-auto scroll-smooth no-scrollbar pl-4 pr-4"
        >
          {courses.map((item, index) => (
            <div
              key={index}
              className="bg-[#f3f4f6] min-w-[210px] h-[270px] rounded-lg p-4 flex flex-col justify-between shadow-md hover:shadow-xl transition"
            >
              <div className="rounded-lg overflow-hidden h-[150px]">
                <img
                  src={item.img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mt-4 pb-4 leading-snug">
                  {item.title}
                </h3>

                <div className="flex gap-2 mt-4 text-sm">
                  <span className="border-gray-400 text-[12px] p-1 rounded-sm font-[300] border ">
                    {item.course}
                  </span>
                  <span className="border-gray-400 text-[12px] p-1 rounded-sm font-[300] border">
                    {item.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 hidden lg:block z-20 bg-white w-11 h-11 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
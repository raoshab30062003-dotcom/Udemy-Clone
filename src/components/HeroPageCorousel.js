import React, { useState } from "react";
import Teacher_1 from "../Images/3cde0b2b-6a65-4627-acb6-f84fa1895a76.jpg";
import Teacher_2 from "../Images/b2e2375e-f309-47ed-b688-7962b4ead2b3.png";

const slides = [
  {
    id: 1,
    title: "Courses from ₹519",
    description:
      "Shape your career opportunities with leadership and AI skills. Offer ends March 13.",
    button: "Save now",
    image: Teacher_1
  },
  {
    id: 2,
    title: "Premium learning, exclusive savings",
    description:
      "Get access to top rated courses and boost your career with expert instructors.",
    button: "Get your offer",
    image: Teacher_2
  }
];

export default function HeroPageCorousel() {

const [currentIndex,setCurrentIndex] = useState(0)

const nextSlide = () =>{
setCurrentIndex(prev =>
prev === slides.length - 1 ? 0 : prev + 1
)
}

const prevSlide = () =>{
setCurrentIndex(prev =>
prev === 0 ? slides.length - 1 : prev - 1
)
}

return (

<div className="pt-6">

{/* Carousel */}
<div className="relative w-full overflow-hidden">

{/* Slides */}
<div
className="flex transition-transform duration-700"
style={{ transform:`translateX(-${currentIndex*100}%)` }}
>

{slides.map((slide)=>(
<div key={slide.id} className="min-w-full">

{/* IMAGE */}
<div className="relative h-[220px] sm:h-[260px] md:h-[70vh]">

<img
src={slide.image}
alt=""
className="w-full h-full object-cover"
/>

{/* DESKTOP CARD */}
<div className="hidden md:flex absolute inset-0 items-center px-20">

<div className="bg-white p-8 rounded-md shadow-xl max-w-[520px]">

<h2 className="text-3xl font-semibold text-[#2a2b3f] mb-3">
{slide.title}
</h2>

<p className="text-gray-600 mb-6">
{slide.description}
</p>

<button className="bg-purple-600 text-white px-6 py-3 rounded-md font-semibold">
{slide.button}
</button>

</div>

</div>

</div>

{/* MOBILE CONTENT */}
<div className="md:hidden px-6 pt-6 pb-8 bg-white">

<h2 className="text-[26px] font-semibold text-[#2a2b3f] mb-3">
{slide.title}
</h2>

<p className="text-gray-600 mb-6">
{slide.description}
</p>

<button className="w-full bg-purple-600 text-white py-4 rounded-xl font-semibold text-lg">
{slide.button}
</button>

</div>

</div>
))}

</div>

{/* LEFT BUTTON */}
<button
onClick={prevSlide}
className="absolute top-[35%] left-3 md:top-1/2 md:-translate-y-1/2
w-10 h-10 rounded-full bg-white shadow-md"
>
❮
</button>

{/* RIGHT BUTTON */}
<button
onClick={nextSlide}
className="absolute top-[35%] right-3 md:top-1/2 md:-translate-y-1/2
w-10 h-10 rounded-full bg-white shadow-md"
>
❯
</button>

</div>

</div>

)
}
import logo from "../Images/logo-udemy.svg"
import goolgeIimage from "../Images/ODF.png"
import { useState } from "react"
import { Link } from "react-router-dom"
export default function Navbar() {
  const [menuOpen,setMenuOpen] = useState(false)
const [openCategory,setOpenCategory] = useState(null)

const toggleCategory = (cat)=>{
  setOpenCategory(openCategory === cat ? null : cat)
}

  return (
    <>
    <div className=" shadow-[0_1px_8px_rgba(0,0,0,0.2)]  hidden lg:block">
      <ul className="flex items-center px-6 gap-3 h-[72px] border-b border-[#9194ac]">

        <li className="flex h-[70px] w-[80px] items-center">
          <img src={logo} alt="udemy Logo" className="h-full w-full object-contain" />
      </li>
        
        <li className='z-60 text-[#2a2b3f] font-[400] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] relative text-[14.5px] group'>
          <div>Explore</div>
           <div className="border border-gray-400 rounded-lg   hidden group-hover:block h-full w-[302px]   absolute top-14 left-6 bg-white z-50 ">
        <ul className="w-[300px] bg-white text-[14.5px] text-[#2a2b3f]">

      {/* New & Featured */}
        <li className="px-4 pt-4 pb-2 group">
    <h4 className="text-[#595c73] font-semibold text-[15px] mb-2">
      New & Featured
    </h4>

    <div className="flex items-center justify-between p-2 rounded hover:bg-gray-100 cursor-pointer">
      <div className="flex items-center gap-2">
        <img src={goolgeIimage} alt="google" className="h-[22px]" />
        <span>Learn AI with Google</span>
      </div>

      <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
    </div>
  </li>

  <hr className="border-gray-200" />

  {/* Explore by Goal */}
  <li className="px-4 pt-4 pb-2 group">
    <h4 className="text-[#595c73] font-semibold text-[15px] mb-2">
      Explore by Goal
    </h4>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Learn AI</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Launch a new career</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Prepare for a certification</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Practice with Role Play</span>
  </li>

  <hr className="border-gray-200 my-2" />

  {/* Categories */}
  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Development</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Business</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Finance & Accounting</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>IT & Software</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>

  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Design</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>
  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Marketing</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>
  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Lifestyle</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>
  <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer group">
    <span>Health & Fitness</span>
    <i className="fa-solid fa-chevron-right text-[11px] text-[#595c73]"></i>
  </li>
</ul>
          </div></li>
        <li className='text-[#2a2b3f] font-[400] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[14.5px]'>Subscribe</li>

        <li>
          <div className='border-1 border-gray-500 w-[440px] flex items-center rounded-3xl h-[50px] px-3 hover:bg-[#f6f7f9] hover:border-[#9194ac] border-1'>
            <span>
              <i className="fa-solid fa-magnifying-glass pr-6 text-gray-400 font-[200]"></i>
            </span>
            <span className='w-full h-full'>
              <input type="text" placeholder='Search for anything' className='w-full h-full' />
            </span>
          </div>
        </li>



        <li className='z-60 font-[400] text-[14.5px] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] relative hover:text-[#6d28d2] text-[#2a2b3f] whitespace-nowrap group'><div>Udemy Business</div><div className="hidden group-hover:block absolute top-10 border border-gray-300 h-[100px] w-[300px] bg-white rounded-lg">
          <ul className="p-3 flex flex-col gap-4">
            <li className="text-black font-[300] ">Compare Plans</li>
            <li className="text-black font-[300]">Try Udemy Business</li>
            </ul></div></li>


        <li className='z-60 font-[400] text-[14.5px] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[#2a2b3f] whitespace-nowrap group relative'>
          <div>Teach on Udemy</div>
         <div className="hidden group-hover:block absolute top-12 w-[320px] rounded-xl border border-gray-300 bg-white shadow-lg p-6">

  <p className="text-center text-[18px] font-semibold text-[#2d2f3f] leading-snug break-words whitespace-normal ">
    Turn what you know into an opportunity and reach millions around the world.
  </p>

  <button className="mt-6 w-full py-3 rounded-lg text-white font-semibold text-[16px] bg-gradient-to-r from-purple-700 to-purple-500 hover:opacity-90 transition">
    Learn more
  </button>

</div>
        </li>

        <li className=' font-[400] text-[14.5px] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[#2a2b3f] whitespace-nowrap'>My learning</li>

        <li>
          <i className="fa-regular fa-heart text-[#2a2b3f] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[17px]"></i>
        </li>

       <li className="relative group cursor-pointer z-60">
  <i className="fa-solid fa-cart-arrow-down text-[#2a2b3f] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[17px]"></i>

  <div className="hidden group-hover:block absolute top-12 right-0 w-[300px] bg-white border border-gray-300 rounded-xl shadow-lg p-6 z-50">
    
    <p className="text-center text-[18px] text-[#6a6f73] mb-4">
      Your cart is empty.
    </p>

    <button className="w-full text-center text-[#6d28d2] font-semibold hover:underline">
      Keep shopping
    </button>

  </div>
</li>

        <li>
          <i className="fa-regular fa-bell text-[#2a2b3f] text-[17px]"></i>
        </li>

       <li className="relative group cursor-pointer z-60">
  <i className="fa-regular fa-circle-user text-[#2a2b3f] p-2.5 px-3 rounded-lg hover:bg-[#f6f6f6] hover:text-[#6d28d2] text-[27px]"></i>

  <div className="hidden group-hover:block absolute right-0 top-12 w-[300px] bg-white border border-gray-300 rounded-xl shadow-lg z-50">

    <ul className="text-[#2a2b3f] text-[15px]">

      {/* Profile section */}
      <li className="flex items-center gap-3 p-4 border-b border-gray-200">
        <div className="h-[60px] w-[60px] rounded-full bg-[#121321] flex items-center justify-center text-white text-[22px] font-semibold">
          RY
        </div>

        <div className="flex flex-col">
          <span className="font-semibold text-[17px]">Rohit Yadav</span>
          <span className="text-[#6a6f73] text-[14px] truncate w-[160px]">
            raoshabrohit8392@gmail.com
          </span>
        </div>
      </li>

      {/* First section */}
      <li className="px-4 py-2 hover:bg-gray-100">My learning</li>
      <li className="px-4 py-2 hover:bg-gray-100">My cart</li>
      <li className="px-4 py-2 hover:bg-gray-100">Wishlist</li>
      <li className="px-4 py-2 hover:bg-gray-100">Refer a friend</li>
      <li className="px-4 py-2 hover:bg-gray-100">Teach on Udemy</li>

      <hr className="my-2 border-gray-200" />

      {/* Second section */}
      <li className="px-4 py-2 hover:bg-gray-100">Notifications</li>

      <li className="flex justify-between items-center px-4 py-2 hover:bg-gray-100">
        <span>Messages</span>
        <span className="bg-purple-600 text-white text-[12px] h-[26px] w-[26px] flex items-center justify-center rounded-full">
          1
        </span>
      </li>

      <hr className="my-2 border-gray-200" />

      {/* Third section */}
      <li className="px-4 py-2 hover:bg-gray-100">Account settings</li>
      <li className="px-4 py-2 hover:bg-gray-100">Payment methods</li>
      <li className="px-4 py-2 hover:bg-gray-100">Subscriptions</li>
      <li className="px-4 py-2 hover:bg-gray-100">Udemy credits</li>

    </ul>

  </div>
</li>

      </ul>
      <div>
        <ul className="flex items-center gap-5 px-20 py-3.5">

          <li className="z-50 group relative font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
           <Link to="/Development"> 
            <div className="">Development</div>
            <div className="absolute top-9 left-[-80px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Web Development</a></li>
                <li><a href="#" className="hover:text-gray-600">Mobile Development</a></li>
                <li><a href="#" className="hover:text-gray-600">Programming Language</a></li>
                <li><a href="#" className="hover:text-gray-600">Programming Language</a></li>
                <li><a href="#" className="hover:text-gray-600">Game Development</a></li>
                <li><a href="#" className="hover:text-gray-600">Database Design & Development</a></li>
                <li><a href="#" className="hover:text-gray-600">Software Testing</a></li>
              </ul>
            </div>
           </Link>
            </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
           <Link to="Business">
            <div>Business</div>
             <div className="absolute top-9 left-[-183px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Entrepreneurship</a></li>
                <li><a href="#" className="hover:text-gray-600">Communication</a></li>
                <li><a href="#" className="hover:text-gray-600">Management</a></li>
                <li><a href="#" className="hover:text-gray-600">Sales</a></li>
                <li><a href="#" className="hover:text-gray-600">Business Strategy</a></li>
              </ul>
            </div>
           </Link>
          </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f]  text-[14px] hover:text-[#6d28d2]"> 
            <Link to="/Finance">
            <div>Finance & Accounting</div>
             <div className="absolute top-9 left-[-257px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
          </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
            <Link to="/IT">
            <div>IT & Software</div>
             <div className="absolute top-9 left-[-413px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div></Link>
            </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
           <Link to="/Office">
            <div>Office Productivity</div>
             <div className="absolute top-9 left-[-517px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
           </Link>
            </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
            <Link to="/Pers_Dv">
            <div>Personal Development</div>
             <div className="absolute top-9 left-[-657px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
          </li>

          <li className="z-50 group relative font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
            <Link to="/Design">
            <div>Design</div>
             <div className="absolute top-9 left-[-810px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
            </li>

          <li className="z-50 relative group font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
            <Link to="/Marketing">
            <div>Marketing</div>
             <div className="absolute top-9 left-[-872px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
            </li>

          <li className="z-50 group relative  font-[400] text-[#2a2b3f] text-[14px] hover:text-[#6d28d2]">
            <Link to="/He_fit">
            <div>Health & Fitness</div>
             <div className="absolute top-9 left-[-957px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
            </li>
          <li className="z-50 group relative font-[400] text-[#2a2b3f]  text-[14px] hover:text-[#6d28d2]">
            <Link to="/Music">
            <div>Music</div>
             <div className="absolute top-9 left-[-1087px]  hidden group-hover:flex items-center justify-center w-screen overflow-x-hidden h-[45px] bg-black text-white">
              <ul className="flex font-[350] text-[15px] items-center justify-center gap-5 z-50 ">
                <li><a href="#" className="hover:text-gray-600">Accounting & BookKeeeping</a></li>
                <li><a href="#" className="hover:text-gray-600">Cryptocurrency & Blockchain</a></li>
                <li><a href="#" className="hover:text-gray-600">Finance</a></li>
                <li><a href="#" className="hover:text-gray-600">Financial Modeling & Analysis</a></li>
                <li><a href="#" className="hover:text-gray-600">Investing & Trading</a></li>
              </ul>
            </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>



    {/* for mobile */}
    {/* MOBILE TOP BAR */}

<div className=" lg:hidden  px-4 h-[70px] shadow-[0_1px_8px_rgba(0,0,0,0.2)]">

<div className="flex items-center justify-between pt-4 ">

<button onClick={()=>setMenuOpen(true)}>
<i className="fa-solid fa-bars text-[22px]"></i>
</button>

<img src={logo} className="h-[35px]" />

<i className="fa-solid fa-cart-shopping text-[20px]"></i>
</div>

</div>


{/* MOBILE MENU DRAWER */}
<div className={`fixed top-0 left-0 w-[280px] h-screen bg-white z-50 shadow-lg transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>

{/* CLOSE BUTTON */}
<div className="flex justify-between items-center p-4 border-b">
<span className="font-semibold">Menu</span>
<button onClick={()=>setMenuOpen(false)}>
<i className="fa-solid fa-xmark text-[22px]"></i>
</button>
</div>


<ul className="text-[15px] text-[#2a2b3f]">

{/* DEVELOPMENT */}
<li className="border-b">

<button
onClick={()=>toggleCategory("dev")}
className="flex justify-between w-full px-4 py-3">

<span>Development</span>
<i className={`fa-solid fa-chevron-${openCategory==="dev"?"down":"right"} text-[12px]`}></i>

</button>

{openCategory==="dev" && (

<ul className="bg-gray-50 text-[14px]">

<li className="px-6 py-2">Web Development</li>
<li className="px-6 py-2">Mobile Development</li>
<li className="px-6 py-2">Programming Languages</li>
<li className="px-6 py-2">Game Development</li>

</ul>

)}

</li>


{/* BUSINESS */}
<li className="border-b">

<button
onClick={()=>toggleCategory("business")}
className="flex justify-between w-full px-4 py-3">

<span>Business</span>
<i className={`fa-solid fa-chevron-${openCategory==="business"?"down":"right"} text-[12px]`}></i>

</button>

{openCategory==="business" && (

<ul className="bg-gray-50 text-[14px]">

<li className="px-6 py-2">Entrepreneurship</li>
<li className="px-6 py-2">Management</li>
<li className="px-6 py-2">Sales</li>
<li className="px-6 py-2">Communication</li>

</ul>

)}

</li>


{/* DESIGN */}
<li className="border-b">

<button
onClick={()=>toggleCategory("design")}
className="flex justify-between w-full px-4 py-3">

<span>Design</span>
<i className={`fa-solid fa-chevron-${openCategory==="design"?"down":"right"} text-[12px]`}></i>

</button>

{openCategory==="design" && (

<ul className="bg-gray-50 text-[14px]">

<li className="px-6 py-2">Graphic Design</li>
<li className="px-6 py-2">UI/UX Design</li>
<li className="px-6 py-2">3D & Animation</li>

</ul>

)}

</li>


{/* SIMPLE LINKS */}

<li className="px-4 py-3 border-b">My Learning</li>
<li className="px-4 py-3 border-b">Wishlist</li>
<li className="px-4 py-3 border-b">Teach on Udemy</li>
<li className="px-4 py-3 border-b">Subscribe</li>

</ul>

</div>


    </>
  )
}

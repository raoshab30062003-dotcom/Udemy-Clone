import React from 'react'
import image1 from '../Images/nasdaq-light.svg'
import image2 from '../Images/netapp-light.svg'
import image3 from '../Images/volkswagen-light.svg'
import image4 from '../Images/eventbrite-light.svg'

export default function Footer() {
  return (
    <div className='bg-[#2a2b3f] w-full'>
      {/* Section 1: Teach on Udemy */}
      <div className='flex flex-col md:flex-row p-5 md:p-8 justify-between items-start md:items-center gap-4'>
        <div className='text-white max-w-2xl'>
          <h3 className='text-[18px] md:text-[20px] font-semibold'>Teach the world online</h3>
          <p className='font-[300] pt-2 text-sm md:text-base'>
            Create an online video course, reach students across the globe, and earn money
          </p>
        </div>
        <div className='text-white w-full md:w-auto'>
          <button className='w-full md:w-auto border p-2 px-4 font-bold text-[14px] rounded-lg hover:bg-white/10 transition'>
            Teach on Udemy
          </button>
        </div>
      </div>

      <hr className='border-gray-600' />

      {/* Section 2: Top Companies */}
      <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between p-5 md:p-8 gap-6'>
        <div className='max-w-xl'>
          <p className='text-white text-md md:text-[18px] font-semibold'>
            Top companies choose <a href="#" className='text-blue-200 cursor-pointer hover:underline'>Udemy Business</a> to build in-demand career skills.
          </p>
        </div>
        <div className='flex flex-wrap gap-6 md:gap-8 items-center grayscale opacity-70'>
          <img src={image1} alt="Nasdaq" className="h-6 md:h-8" />
          <img src={image2} alt="NetApp" className="h-6 md:h-8" />
          <img src={image3} alt="Volkswagen" className="h-6 md:h-8" />
          <img src={image4} alt="Eventbrite" className="h-6 md:h-8" />
        </div>
      </div>

      <hr className='border-gray-600' />

      {/* Section 3: Skills Exploration Grid */}
      <div className='p-5 md:p-10'>
        <h3 className='text-white text-lg md:text-xl font-semibold pb-8'>Explore top skills and certifications</h3>
        
        {/* Responsive Grid: 2 columns on mobile, 4 on desktop */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12'>
          <div>
            <h5 className='text-white text-[15px] md:text-[17px] font-semibold mb-3'>In-demand Careers</h5>
            <ul className='space-y-2'>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Data Scientist</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Full Stack Developer</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Cloud Engineer</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Project Manager</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white text-[15px] md:text-[17px] font-semibold mb-3'>Web Development</h5>
            <ul className='space-y-2'>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Javascript</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>React JS</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Angular</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Java</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white text-[15px] md:text-[17px] font-semibold mb-3'>IT Certifications</h5>
            <ul className='space-y-2'>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Amazon AWS</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Azure Fundamentals</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Kubernetes</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white text-[15px] md:text-[17px] font-semibold mb-3'>Leadership</h5>
            <ul className='space-y-2'>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Management Skills</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Productivity</a></li>
              <li><a href="#" className='text-white/80 hover:text-white font-[300] text-[13px] md:text-[14px]'>Emotional Intelligence</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 4: Main Footer Links */}
      <div className='bg-[#202230]'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 p-5 md:p-10 gap-8 md:gap-16'>
          <div>
            <h5 className='text-white font-semibold mb-4'>About</h5>
            <ul className='space-y-2 text-white/70 text-sm'>
              <li><a href="#" className='hover:text-white'>About us</a></li>
              <li><a href="#" className='hover:text-white'>Careers</a></li>
              <li><a href="#" className='hover:text-white'>Contact us</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white font-semibold mb-4'>Discover</h5>
            <ul className='space-y-2 text-white/70 text-sm'>
              <li><a href="#" className='hover:text-white'>Get the app</a></li>
              <li><a href="#" className='hover:text-white'>Teach on Udemy</a></li>
              <li><a href="#" className='hover:text-white'>Plans and Pricing</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white font-semibold mb-4'>Business</h5>
            <ul className='space-y-2 text-white/70 text-sm'>
              <li><a href="#" className='hover:text-white'>Udemy Business</a></li>
            </ul>
          </div>
          <div>
            <h5 className='text-white font-semibold mb-4'>Legal</h5>
            <ul className='space-y-2 text-white/70 text-sm'>
              <li><a href="#" className='hover:text-white'>Privacy policy</a></li>
              <li><a href="#" className='hover:text-white'>Terms</a></li>
              <li><a href="#" className='hover:text-white'>Sitemap</a></li>
            </ul>
          </div>
        </div>

        <hr className='border-gray-700 mx-5 md:mx-10' />

        {/* Bottom Bar */}
        <div className='flex flex-col md:flex-row p-5 md:p-10 justify-between items-center gap-6 text-white text-sm'>
          <div className='flex flex-col md:flex-row items-center gap-4'>
            <img 
              src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy-inverted.svg" 
              className='w-[90px] md:w-[100px]' 
              alt="Udemy Logo" 
            />
            <span className='font-[300] opacity-70'>© 2026 Udemy, Inc.</span>
          </div>
          <div className='flex gap-6 opacity-80'>
            <button className='hover:text-white'>Cookie Settings</button>
            <button className='flex items-center gap-1 hover:text-white border border-gray-600 px-3 py-1 rounded'>
              <span>🌐</span> English
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
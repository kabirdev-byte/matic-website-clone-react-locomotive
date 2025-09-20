import React from "react";

import Star from '../../assets/imgs/star.png'

function About() {
    return (
        <div className="about w-full h-[110vh] bg-[#141410] flex flex-col justify-evenly items-center" data-scroll-section>
          <div className="about-contant w-[90%] flex flex-col justify-evenly items-center ">
            <img className='p-5 mb-14' src={Star} alt="" data-scroll data-scroll-speed="2" />
            <p className='text-[3vw] text-white leading-normal text-center' data-scroll data-scroll-speed="2">
              I'm David Matias, I'm a Brand & Webflow Designer, Currently residing in the lush Victoria Street London, Matias operates globally and is ready to take on any design challenge.
            </p>
            <div className="about-btn flex justify-between items-center gap-6 mt-20 " data-scroll data-scroll-speed="2">
              <button className='bg-[#c9f31d] text-zinc-950'>ABOUT</button>
              <button className='bg-[#1d1d1d] text-[white]'>EXPERIENCE</button>
              <button className='bg-[#1d1d1d] text-[white]'>EDUCATION</button>
              <button className='bg-[#1d1d1d] text-[white]'>SKILLS</button>
            </div>
          </div>
        </div>
    )

}
export default About;
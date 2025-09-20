import React from 'react';
import { FaBars } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";
import { TbGridDots } from "react-icons/tb";
import { FaPlay } from "react-icons/fa";
import logo from '../../assets/imgs/logo(1).png'
import Man from '../../assets/imgs/man.png'
import Arrow from '../../assets/imgs/arrow.png'
import Scroll from '../../assets/imgs/scroll.png'
import { Link } from 'react-router-dom';


function Home(){
    return(
         <div id='top' className="main h-screen w-full relative bg-black" data-scroll-section>

          <nav className='nav w-full h-[18vh] border-b border-gray-700 flex justify-between items-center text-sm p-4' >
            <img className='h-10' src={logo} alt="" />
            <ul className='text-white flex justify-between gap-6 w-[45vw] '>
              <li>
              Home
              </li>
              <li>ABOUT</li>
              <li>WORK</li>
              <li>SERVICES</li>
              <li>TESTIMONIAL</li>
              <li>BLOG</li>
              <li>CONTACT</li>
            </ul>
            <div className="nav-end flex w-[210px] justify-between items-center">
              <button className='flex text text-black gap-3  text-xl items-center bg-[#c9f31d] p-4 rounded-sm '>
                Let's Talk <IoIosArrowRoundForward className='text' />

              </button>
              <div className="icon bg-white p-4 text-[27px] rounded-sm"><FaBars /></div>
            </div>
          </nav>


          <div className="hero w-full h-[82vh] relative">
            <div className="left absolute top-[45%] left-2.5 w-8 h-[100vh] flex flex-col justify-between items-center">
              <TbGridDots className='text-[25px] text-gray-400' />
              <p className="num writing-[vertical-lr] [text-orientation:sideways] text-amber-50">
                +92 (318)-4034521
              </p>
              <p className='scroll text-white'>SCROLL DOWN</p>
              <img className='w-28 h-56' src={Scroll} alt="" />
            </div>

            <div className="middle absolute w-[60vw] left-[45px] top-[43%]">
              <div className="middle-top text-white border-b border-amber-50 w-[50%] text-[2vw] pb-4">
                <p>Currently Available For Freelance </p>
                <p className='flex items-center'>Worldwide <IoIosArrowRoundForward className='-rotate-45 text-4xl' /></p>
              </div>

              <div className="middle-mid text-white text-[8vw] font-bold leading-24 pt-[30px]">
                <h1 data-scroll data-scroll-speed="2">
                  Creative Visual <span className='fill-text'>Designer</span>
                </h1>
              </div>

              <div className="middle-bottom mt-[15vh] flex justify-between items-center w-[33%]" data-scroll data-scroll-speed="2">
                <img className='arrow' src={Arrow} alt="" />
                <div className="relative w-20 h-20 rounded-full border border-amber-50">
                  <FaPlay className='absolute text-white play' />
                  <div className='cir absolute w-20 h-20 rounded-full border-2 border-amber-50'></div>
                </div>
                <p className='text-amber-50 font-semibold text-[19px]'>Work <br />Process</p>
              </div>
            </div>

            <div className="right absolute right-0 h-[140vh] top-[14%]">
              <img className='h-[100%]' src={Man} alt="" />
            </div>
          </div>
        </div>
   
    )
}

export default Home;
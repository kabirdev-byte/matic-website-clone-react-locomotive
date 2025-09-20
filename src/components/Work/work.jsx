import React from 'react';
import Pro1  from "../../assets/imgs/pro1.png";
import Pro2 from "../../assets/imgs/pro2.png";
import Pro3  from "../../assets/imgs/pro3.png";
import Pro4  from "../../assets/imgs/pro4.png";
import Pro5  from "../../assets/imgs/pro5.png";
import Pro6  from "../../assets/imgs/pro6.png";


  import { IoIosArrowRoundForward } from "react-icons/io";


function work(){
    return(
        <div className="work flex flex-col items-center bg-[#141410] w-full " data-scroll-section>
          <div className="work-heading w-[65%] h-[60vh] flex flex-col items-center justify-evenly ">
            <div className="heading-top flex justify-between items-center w-[55%]  " data-scroll data-scroll-speed="2">
              <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
              <p className='italic text-[#c9f31d]'>Complete Project</p>
              <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
            </div>
            <div className="heading-bottom">
              <h1 data-scroll data-scroll-speed="2" className='text-white text-[4vw] text-center'>Look At My Portfolio And Give Me Your Feedback</h1 >
            </div>
          </div>
          <div className="work-container w-full p-3  flex justify-between items-center">

            <div className="work-left w-[48%]  flex flex-col justify-between gap-7">
              <div className="pro1 w-[100%] h-[100vh] border flex flex-col justify-between" data-scroll data-scroll-speed="2">
                <div className="pro-img w-full h-[80%] overflow-hidden">
                  <img className='w-full h-full' src={Pro1} alt="" />

                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left ">
                    <p className='text-[#c9f31d] text-[18px]'>PRODUCT DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Brand Identity & Motion Design</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className='text-white -rotate-45 text-[25px] font-light' />
                  </div>
                </div>
              </div>
              <div className="pro3 w-[100%] h-[100vh] border flex flex-col justify-between " data-scroll data-scroll-speed="2">
                <div className="pro-img w-full h-[80%] overflow-hidden">
                  <img className='w-full h-full' src={Pro3} alt="" />

                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left border ">
                    <p className='text-[#c9f31d] text-[18px]'>UI/UX DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Mobile Application Development</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className='text-white -rotate-45 text-[25px] font-light' />
                  </div>
                </div>
              </div>
              <div className="pro5 w-full h-[140vh] border flex flex-col justify-between overflow-hidden" data-scroll data-scroll-speed="2">
                <div className="pro5-img w-full h-[120vh]">
                  <img className='w-full h-full' src={Pro5} alt="" />
                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left ">
                    <p className='text-[#c9f31d] text-[18px]'>PRODUCT DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Design & Branding Mokeup</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className='text-white -rotate-45 text-[25px] font-light' />
                  </div>
                </div>
              </div>
            </div>
            <div className="work-right w-[48%]  flex flex-col justify-between gap-7">
              <div className="pro5 w-full h-[140vh] border flex flex-col justify-between overflow-hidden">
                <div className="pro5-img w-full h-[120vh]">
                  <img className='w-full h-full' src={Pro2} alt="" />
                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left ">
                    <p className='text-[#c9f31d] text-[18px]'>UI/UX DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Mobile Application Development</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className=' -rotate-45 text-[25px] font-light' />
                  </div>
                </div>
              </div>
              <div className="pro3 w-[100%] h-[100vh] border flex flex-col justify-between ">
                <div className="pro-img w-full h-[80%] overflow-hidden">
                  <img className='w-full h-full' src={Pro4} alt="" />

                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left border ">
                    <p className='text-[#c9f31d] text-[18px]'>UI/UX DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Mobile Application Development</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className='text-white -rotate-45 text-[25px] font-light' />
                  </div>
                </div>
              </div>
              <div className="pro3 w-[100%] h-[100vh] border flex flex-col justify-between " data-scroll data-scroll-speed="2" >
                <div className="pro-img w-full h-[80%] overflow-hidden">
                  <img className='w-full h-full' src={Pro6} alt="" />

                </div>
                <div className="pro-p flex justify-between items-center">
                  <div className="p-left border ">
                    <p className='text-[#c9f31d] text-[18px]'>UI/UX DESIGN</p>
                    <p className='text-white font-medium text-3xl'>Mobile Application Development</p>
                  </div>
                  <div className="p-right w-[70px] h-[70px] bg-[#1d1d1d] flex justify-center items-center">
                    <IoIosArrowRoundForward className='text-white -rotate-45 text-[25px] font-light' />

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    )
            
    
}
export default work

import React from 'react'

  import { IoIosArrowRoundForward } from "react-icons/io";


  function Service() {
    return (
     <div className="services w-full  bg-[#141410] flex justify-center items-center flex-col gap-7 pb-10" data-scroll-section>
          <div className="services-heading w-[60%] h-[60vh] flex flex-col items-center justify-evenly ">
            <div className="heading-top flex justify-between items-center w-[70%]  " >
              <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
              <p className='italic text-[#c9f31d]'>Services That i Provide</p>
              <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
            </div>
            <div className="heading-bottom">
              <h1 data-scroll data-scroll-speed="2" className='text-white text-[4vw] text-center'>My Special Service For Your Business Development</h1 >
            </div>
          </div>
          <div className="services-show w-full p-2.5 flex flex-col gap-2.5">
            <div className="service1 w-full  flex justify-between pt-12 " data-scroll data-scroll-speed="2">
              <p className='text-white text-2xl'>01</p>
              <div className="ser-right w-[90%] h-[20vh] flex justify-between  ">
                <div className="ser-right-fir text-white font-bold">
                  <p className='text-[20px]'>Designer</p>
                  <h1 className='text-4xl'>IIlustration Design</h1>
                </div>
                <div className="ser-right-mid w-[38%]">
                  <p className='text-[#999999]'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                </div>
                <div className="ser-right-end w-[70px] h-[70px] rounded-[5px] bg-[#1d1d1d] flex justify-center items-center text-white">
                  <IoIosArrowRoundForward className='-rotate-45 text-4xl' />
                </div>

              </div>
            </div>
            <div className="service2 w-full  flex justify-between pt-12 "data-scroll data-scroll-speed="2">
              <p className='text-white text-2xl'>02</p>
              <div className="ser-right w-[90%] h-[20vh] flex justify-between  ">
                <div className="ser-right-fir text-white font-bold">
                  <p className='text-[20px]'>Branding</p>
                  <h1 className='text-4xl'>Business Branding</h1>
                </div>
                <div className="ser-right-mid w-[38%]">
                  <p className='text-[#999999]'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                </div>
                <div className="ser-right-end w-[70px] h-[70px] rounded-[5px] bg-[#1d1d1d] flex justify-center items-center text-white">
                  <IoIosArrowRoundForward className='-rotate-45 text-4xl' />
                </div>

              </div>
            </div>
            <div className="service3 w-full  flex justify-between pt-12 "data-scroll data-scroll-speed="2">
              <p className='text-white text-2xl'>03</p>
              <div className="ser-right w-[90%] h-[20vh] flex justify-between  ">
                <div className="ser-right-fir text-white font-bold">
                  <p className='text-[20px]'>UI/UX Design</p>
                  <h1 className='text-4xl'>Web UI/UX Design</h1>
                </div>
                <div className="ser-right-mid w-[38%]">
                  <p className='text-[#999999]'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                </div>
                <div className="ser-right-end w-[70px] h-[70px] rounded-[5px] bg-[#1d1d1d] flex justify-center items-center text-white">
                  <IoIosArrowRoundForward className='-rotate-45 text-4xl'  />
                </div>

              </div>
            </div>
            <div className="service4 w-full  flex justify-between pt-12 "data-scroll data-scroll-speed="2">
              <p className='text-white text-2xl'>04</p>
              <div className="ser-right w-[90%] h-[20vh] flex justify-between  ">
                <div className="ser-right-fir text-white font-bold">
                  <p className='text-[20px]'>Web Design</p>
                  <h1 className='text-4xl'>Application Design</h1>
                </div>
                <div className="ser-right-mid w-[38%]">
                  <p className='text-[#999999]'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                </div>
                <div className="ser-right-end w-[70px] h-[70px] rounded-[5px] bg-[#1d1d1d] flex justify-center items-center text-white">
                  <IoIosArrowRoundForward className='-rotate-45 text-4xl'/>
                </div>

              </div>
            </div>
            <div className="service5 w-full  flex justify-between pt-12 "data-scroll data-scroll-speed="2">
              <p className='text-white text-2xl'>05</p>
              <div className="ser-right w-[90%] h-[20vh] flex justify-between  ">
                <div className="ser-right-fir text-white font-bold">
                  <p className='text-[20px]'>SEO Analytics</p>
                  <h1 className='text-4xl'>Digital Marketing</h1>
                </div>
                <div className="ser-right-mid w-[38%]">
                  <p className='text-[#999999]'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                </div>
                <div className="ser-right-end w-[70px] h-[70px] rounded-[5px] bg-[#1d1d1d] flex justify-center items-center text-white">
                  <IoIosArrowRoundForward className='-rotate-45 text-4xl' />
                </div>

              </div>
            </div>

          </div>
        </div>
    )
  }


export default Service;

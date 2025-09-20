import React from 'react';
import Man1 from '../../assets/imgs/man1.png';
import Man2 from '../../assets/imgs/man2.png';
import Man3 from '../../assets/imgs/man3.png';
import Quote from '../../assets/imgs/quote.png'
import { MdStarOutline } from "react-icons/md";

function Testimonial() {
    return (
        <div className="testimonial w-full bg-[#000000] flex flex-col justify-center items-center"
            data-scroll-section>
            <div className="testimonial-heading w-[50%] h-[50vh] flex flex-col items-center justify-evenly ">
                <div className="heading-top flex justify-between items-center w-[55%]  " data-scroll data-scroll-speed="2">
                    <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
                    <p className='italic text-[#c9f31d]'>Testimonial</p>
                    <div className='w-[90px] h-0.5 bg-[#c9f31d] border border-[#c9f31d]'></div>
                </div>
                <div className="heading-bottom pb-5">
                    <h1 data-scroll data-scroll-speed="2" className='text-white text-[4vw] text-center'>Happy Words From Happy Customer</h1 >
                </div>
            </div>
            <div className="testimonila-main w-full h-[100vh] bg-[#171717] flex justify-between p-[20px]" data-scroll data-scroll-speed="2">

                <div className="testimonial-left flex flex-col justify-between w-auto h-auto  ">
                    <div className="man1">
                        <img src={Man1} alt="" />
                    </div>
                    <div className="man3">
                        <img src={Man3} alt="" />

                    </div>
                </div>

                <div className="quote h-[100%] w-[60%]  flex justify-center items-center">

                    <div className="inner-quote  w-full h-[70%] relative">
                        <img className='absolute' src={Quote} alt="" />
                        <div className="star flex justify-center items-center gap-[1px] text-[#e29212] absolute left-[2%] top-[10%] text-2xl">
                            <MdStarOutline />
                            <MdStarOutline />
                            <MdStarOutline />
                            <MdStarOutline />
                            <MdStarOutline />

                        </div>
                        <p className='text-white absolute text-2xl top-[20%] left-[2%]' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam aspernatur necessitatibus, sequi vel saepe esse eligendi nisi quibusdam consequatur  tempora ullam? Quasi, odit, recusandae eum quos voluptatibus qui sunt excepturi aperiam itaque, quae inventore teneturs!</p>
                        <div className="quote-end w-[98%]  absolute bottom-0 left-[2%]">
                            <p className='font-bold text-[#c9f31d] text-2xl'>Shawn Beltran</p>
                            <p className='text-[#929292] text-[18px]'>Bussiness Owner</p>
                        </div>
                    </div>

                </div>
                <div className="man2">
                    <img src={Man2} alt="" />
                </div>


            </div>
            <div className="quote-foot bg-black w-full h-[20vh]"></div>
        </div>
    )
}
export default Testimonial;
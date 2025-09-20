import React from "react";
import { IoEyeOutline } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import Bblog1 from "../../assets/imgs/bblog1.png"
import Bblog2 from "../../assets/imgs/bblog2.png"
import Bblog3 from "../../assets/imgs/bblog3.png"


function Blog(){
    return(
        <div className="blog bg-[#191916] w-full pt-28 pb-28 pl-2.5 pr-2.5 flex justify-between  " data-scroll-section  >
                <div className="blog-left w-[30%]  ">
                    <div className="blog-heading flex  items-center gap-7"data-scroll data-scroll-speed="2">
                        <div className="line bg-[#c9f31d] h-[1px] w-20"></div>
                        <p>My Blogs</p>
                    </div >
                    <div className="recent-post"data-scroll data-scroll-speed="2">
                        <p className="text-white text-[4.9vw] ">Recent Posts</p>
                    </div>
                    <div className="blog-cir relative bg-[#c9f31d] w-[15vw] h-[15vw] mt-[5vw] flex justify-center items-center text-center flex-col left-3.5"data-scroll data-scroll-speed="2">
                        <p className="text-[30px]">
                            <IoIosArrowRoundForward/>
                        </p>
                        <p>Click More Work</p>
                            <div className="inner-blog absolute w-[100%] h-[100%] top-4 right-2.5"></div>
                    </div>
                </div>
                <div className="blog-right w-[65%] ">
                    <div className="blog1  w-full pt-[40px] pb-[40px] flex justify-between items-center">
                        <div className="blog-left w-[40%] flex flex-col justify-between gap-7">
                            <p className="text-[#929392] text-[18px] pl-4">September 18,2025</p>
                            <p  className="text-white text-[2.4vw] font-bold  blogh">Brand Design That Helps The Company Grow</p>
                        </div>
                        <div className="blog-img  w-[300px] h-auto opacity-0  overflow-hidden rounded-[5px] ">
                            <img src={Bblog1} alt="" />
                        </div>
                        <div className="eye-icon w-[5vw] h-[5vw] flex justify-center items-center text-white text-[20px]">
                            <IoEyeOutline />

                        </div>

                    </div>
                    <div className="blog2  w-full pt-[40px] pb-[40px] flex justify-between items-center">
                        <div className="blog-left w-[40%] flex flex-col justify-between gap-7">
                            <p className="text-[#929392] text-[18px] pl-4">September 18,2025</p>
                            <p className="text-white text-[2.4vw] font-bold blogh">Brand Design That Helps The Company Grow</p>
                        </div>
                        <div className="blog-img  w-[300px] h-auto opacity-0  overflow-hidden rounded-[5px] ">
                            <img src={Bblog2} alt="" />
                        </div>
                        <div className="eye-icon w-[5vw] h-[5vw] flex justify-center items-center text-white text-[20px]">
                            <IoEyeOutline />

                        </div>

                    </div>
                    <div className="blog2 border  w-full pt-[40px] pb-[40px] flex justify-between items-center">
                        <div className="blog-left w-[40%] flex flex-col justify-between gap-7">
                            <p className="text-[#929392] text-[18px] pl-4">September 18,2025</p>
                            <p className="text-white text-[2.4vw] font-bold blogh">Brand Design That Helps The Company Grow</p>
                        </div>
                        <div className="blog-img  w-[300px] h-auto opacity-0  overflow-hidden rounded-[5px] ">
                            <img src={Bblog3} alt="" />
                        </div>
                        <div className="eye-icon w-[5vw] h-[5vw] flex justify-center items-center text-white text-[20px]">
                            <IoEyeOutline />

                        </div>

                    </div>
                </div>
        </div>
    )
}
export default Blog;
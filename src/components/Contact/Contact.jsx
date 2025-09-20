import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";


function Contact(){
    return(
        <div className="contact w-full bg-[#191519] h-screen pt-[50px] flex flex-col justify-evenly items-center gap[100px]"data-scroll-section>
                <h1 className="text-white text-[12vw] ">GET IN TOUCH</h1>
                <div className="contact-bottom w-full flex justify-between p-3.5 ">
                        <div className="contact-left w-[40%] text-white flex flex-col gap-[70px]">
                            <p className="text-[27px]">Hello, I’m David Matias, Website & User Interface Designer based in London.</p>
                            <p className="font-medium underline text-3xl">kabirjamshaid4@gmail.com</p>
                        </div>
                        <div className="contact-right w-[50%]  flex flex-wrap text-2xl justify-end">
                            <button className=" h-[80px] w-[220px] m-2.5 rounded-[5px] text-white p-3.5
                             outline-0 border border-gray-600  flex justify-between items-center"  >Facebook <IoIosArrowRoundForward/></button>
                            <button className=" h-[80px] w-[220px] m-2.5 rounded-[5px] text-white p-3.5
                             outline-0 border border-gray-600  flex justify-between items-center"  >Youtube <IoIosArrowRoundForward/></button>
                            <button className=" h-[80px] w-[220px] m-2.5 rounded-[5px] text-white p-3.5
                             outline-0 border border-gray-600  flex justify-between items-center"  >Instagram <IoIosArrowRoundForward/></button>
                            <button className=" h-[80px] w-[220px] m-2.5 rounded-[5px] text-white p-3.5
                             outline-0 border border-gray-600  flex justify-between items-center"  >Linkdin <IoIosArrowRoundForward/></button>

                        </div>
                </div>
        </div>
    )
}
export default Contact;
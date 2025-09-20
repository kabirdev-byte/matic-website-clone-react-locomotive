import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
function Footer() {
    return (
        <div className="footer w-full h-[20vh] bg-[#161716] flex justify-between items-center p-[20px]" data-scroll-section>

            <p className="text-white text-[20px]">Copyright © 2023 <span className="text-[#c9f31d]">Matias</span> . All rights reserved.</p>
            <div className="footer mid text-white text-[17px] flex gap-[25px]">
                <p className="hover:text-[#c9f31d] cursor-pointer">Terms & Condition</p>
                <p className="hover:text-[#c9f31d] cursor-pointer ">Privacy Policy</p>
            </div>
            <a  href="top">
            <button   className="text-black bg-[#c9f31d] outline-0 p-5 text-[20px] rounded-[10px] hover:cursor-pointer">
                <IoIosArrowRoundForward className="-rotate-90 "/>
            </button>
            </a>
        </div>
    )
}
export default Footer;
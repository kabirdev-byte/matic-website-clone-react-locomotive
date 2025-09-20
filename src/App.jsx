import React from 'react'
import './App.css'
import Personal from "./assets/imgs/personal.png";
import Services from './components/Services/services.jsx';
import Work from "./components/Work/work.jsx";
import About from './components/About/about.jsx'
import Home from './components/Home/home.jsx'
import Testimonial from './components/Testimonial/Testimonial.jsx';
import Blog from './components/Blog/Blog.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import SmoothScroll from './components/SmoothScroll';
import { Route,Routes } from 'react-router-dom';

function App() {
  return (
<>
<Routes>
    
</Routes>

    <SmoothScroll>
      <div id="main">

          {/* Home */}


        <Home/>


        {/* ABOUT */}

        <About/>



        <div className="personal-container w-full h-[110vh] bg-[#191916] flex justify-evenly items-center" data-scroll-section  >
          <div className="personal-img   w-[40%] h-[80%] " data-scroll data-scroll-speed="2">
            <img className='w-[100%] h-[100%]' src={Personal} alt="" />
          </div>
          <div className="personal-p  w-[50%] h-[80%] flex justify-between items-center flex-col ">
            <div className="personal-top " data-scroll data-scroll-speed="2">
              <h1 className='text-white text-[3vw] font-bold pb-5'>Personal Info</h1>
              <p className='text-[#999999] text-[18px]'>Neque porro quisquam est, qui dolorem ipsum quia dolor sit consectetur, aliquam quaerats voluptatem. Ut enim ad minima veniam, exercitationem laboriosam, nisi ut aliquid ex ea autem velit esse quam nihil</p>
            </div>
            <div className="personal-btm  w-full flex flex-wrap gap-5" data-scroll data-scroll-speed="2">
              <div className="personal-content flex flex-col justify-center gap-2.5">
                <p className='text-[#999999]'>Email</p>
                <p className='text-[white]'>kabirjamshaid4@gmail.com</p>
              </div>
              <div className="personal-content flex flex-col justify-center gap-2.5">
                <p className='text-[#999999]'>Phone</p>
                <p className='text-[white]'>+92 (318)-4034521</p>
              </div>
              <div className="personal-content flex flex-col justify-center gap-2.5">
                <p className='text-[#999999]'>Address</p>
                <p className='text-[white]'>Pakistan, Lahore</p>
              </div>
              <div className="personal-content flex flex-col justify-center gap-2.5">
                <p className='text-[#999999]'>Follow</p>
                <p className='text-[white]'>Social Medias</p>
              </div>
            </div>
          </div>
        </div>

                                 {/* Work */}
        <Work />
                                 {/* Services */}
        <Services />
                                 {/* Testimonial */}
        <Testimonial/>                       
        
        {/* Blog */}

        <Blog/>
      <Contact/>
      <Footer/>
      </div>
    </SmoothScroll>
    </>
  );
}

export default App;

import React from "react";
import Girl from "../assets/girl.jpg";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-scroll";

const Home = () => {
  return (
    <div
      name="home"
      className="h-screen w-full bg-gradient-to-b from-black via-black to-gray-800 home"
    >
      <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row">
      <div className="small-screen hidden">
          <img
            src={Girl}
            alt="profile"
            className="rounded-2xl mx-auto w-1/2"
          />
        </div>
        <div className="flex flex-col justify-center h-full w-full">
          <h2 className="text-4xl sm:text-6xl font-bold text-white whitespace-nowrap">
            Full Stack <br></br>Web Developer
          </h2>
          <h3 className="text-xl sm:text-3xl text-white whitespace-nowrap">Rifka Humaira Hamidi
          </h3>

          <div className="portfolio-btn">
            <Link
              to="portfolio"
              smooth
              duration={500}
              className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 cursor-pointer"
            >
              Portfolio
              <span className="group-hover:rotate-90 duration-300">
                <MdOutlineKeyboardArrowRight size={25} className="ml-1" />
              </span>
            </Link>
          </div>
        </div>
        <div className="big-screen">
          <img
            src={Girl}
            alt="profile"
            className="rounded-2xl mx-auto"
          />
        </div>
        
      </div>
    </div>
  );
};

export default Home;

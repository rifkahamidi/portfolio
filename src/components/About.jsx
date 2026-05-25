import React from "react";

const About = () => {
  return (
    <div
      name="about"
      className="text-white about"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-gray-500">
            About
          </p>
        </div>
        <p className="text-xl">
        Junior Web Developer working across frontend and backend programming. 
        I am focused on improving my skills and eager to learn new technologies.
        Currently taking on freelance projects and open to working with any web tech stack.
        </p>
        <br />
        <p className="text-xl">
        I have 1 years of experience building and designing web applications.
        I develop web using React, Tailwind CSS, Bootstrap, framework Laravel and Yii, with MySQL for database management.
        </p>
        
      </div>
    </div>
  );
};

export default About;

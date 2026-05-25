import React from "react";
import dashboard from "../assets/portfolio/dashboard.jpg";
import tugurejo from "../assets/portfolio/tugurejo.jpeg";
import iptracker from "../assets/portfolio/iptracker.jpg";
import nftportal from "../assets/portfolio/nftportal.jpg";
import icdsos from "../assets/portfolio/icdsos.jpeg";
import waveportal from "../assets/portfolio/waveportal.jpg";

const Portfolio = () => {
  const portfolios = [
    {
      id: 1,
      src: dashboard,
      link: 'https://dashboard-evaluasi.student.stis.ac.id/',
    },
    {
      id: 2,
      src: icdsos,
      link: 'https://proceedings.stis.ac.id/icdsos/article/view/581',
    },
    {
      id: 3,
      src: tugurejo,
      link: 'https://tugurejodesa.wordpress.com/',
      // repo: 'https://github.com/rahulkarda/NASA-APOD'
    },
  ];

  return (
    <div
      name="portfolio"
      className="text-white portfolio"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center h-full w-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-gray-500">
            Portfolio
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-12 sm:px-0">
          {portfolios.map(({ id, src, link }) => (
            <div key={id} className="shadow-md shadow-gray-600 rounded-lg">
              <img
                src={src}
                alt="projects"
                className="rounded-md duration-200 hover:scale-105 w-full aspect-video object-cover object-top cursor-pointer"
                onClick={ () => window.open(link, '_blank')}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

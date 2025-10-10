import React from "react";
import { Play } from "lucide-react";
import { Box } from "lucide-react";
import BanImg from "../../assets/banner.png";

const Banner = () => {
  return (
    <div>
      <div className="text-center max-w-[800px] mx-auto space-y-6">
        <h1 className="font-bold text-3xl">
          We Build <br />
          <span className="text-blue-500">Productive</span> Apps
        </h1>
        <p className="text-[#627382]">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center gap-2">
          <button className="px-4 py-2 border-2 border-gray-200 rounded-sm">
            <a
              className="flex items-center"
              href="https://play.google.com/store/games?hl=en"
              target="_blank"
            >
              <Play />
              Google Play
            </a>
          </button>
          <button className="px-4 py-2 border-2 border-gray-200 rounded-sm">
            <a
              className="flex items-center"
              href="https://www.apple.com/app-store/"
              target="_blank"
            >
              <Box />
              Apps Store
            </a>
          </button>
        </div>
      </div>
      <div>
        <figure className="flex justify-center mt-6">
          <img src={BanImg} alt="" />
        </figure>
        <div className="bg-blue-500 text-white text-center">
          <h2 className="text-2xl font-bold p-6">
            Trusted by Millions, Built for You
          </h2>
          <div className="flex justify-around items-center p-4">
            <div>
              <p>Total Downloads</p>
              <h3 className="text-5xl font-bold">29.6M</h3>
              <p>21% more than last month</p>
            </div>
            <div>
              <p>Total Reviews</p>
              <h3 className="text-5xl font-bold">906K</h3>
              <p>46% more than last month</p>
            </div>
            <div>
              <p>Active Apps</p>
              <h3 className="text-5xl font-bold">132+</h3>
              <p>31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;

import React from "react";
import { Download } from "lucide-react";
import { Star } from "lucide-react";

const Ap = ({ insApp, handleUninstall }) => {
  const { id, image, ratingAvg, size, title, downloads } = insApp;
  return (
    <div>
      <div className="flex justify-between m-4 shadow-sm p-4">
        <div className="flex gap-3 items-center">
          <figure>
            <img className="w-[50px]" src={image} alt="" />
          </figure>
          <div>
            <h1 className="font-bold text-2xl">App: {title}</h1>
            <div className="flex gap-3 mt-2">
              <p className="flex">
                <Download />
                {downloads}M
              </p>
              <p className="flex">
                <Star />
                {ratingAvg}
              </p>
              <p>{size}MB</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => handleUninstall(id)}
          className="bg-green-600 text-white px-6 rounded-xl"
        >
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default Ap;

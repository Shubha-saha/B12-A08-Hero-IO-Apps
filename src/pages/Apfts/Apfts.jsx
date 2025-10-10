import React, { Suspense } from "react";
import Apft from "../Apft/Apft";

const Apfts = ({ data }) => {
  return (
    <div className="mx-14">
      <h1 className="text-center text-3xl font-bold mt-6">
        Our All Applications
      </h1>
      <p className="text-center text-[#627382] mt-3">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="mt-6 flex flex-col-reverse md:flex-row justify-between gap-3">
        <h2 className="font-bold text-2xl">(20) Apps Found</h2>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" className="grow" placeholder="search Apps" />
        </label>
      </div>
      <Suspense>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {data.map((singleApft) => (
            <Apft key={singleApft.id} singleApft={singleApft}></Apft>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Apfts;

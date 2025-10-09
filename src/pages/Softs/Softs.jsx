import React, { Suspense } from "react";
import Soft from "../Soft/Soft";

const Softs = ({ data }) => {
  return (
    <div className="mx-14">
      <h1 className="text-center text-3xl font-bold mt-6">
        {/* {page === "home" ? "Trending Apps" : "Our All Applications"} */}
        Trending Apps
      </h1>
      <p className="text-center text-[#627382] mt-3">
        Explore All Trending Apps on the Market developed by us
      </p>
      <Suspense>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {data.map((singleSoft) => (
            <Soft key={singleSoft.id} singleSoft={singleSoft}></Soft>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Softs;

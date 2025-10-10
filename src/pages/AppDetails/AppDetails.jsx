import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import download from "../../assets/icon-downloads.png";
import rating from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";
import { addToStoreDB } from "../../utility/addToDB";

const AppDetails = () => {
  const { id } = useParams();
  const appId = parseInt(id);
  const data = useLoaderData();
  const singleApp = data.find((app) => app.id === appId);
  const { image, description, reviews, ratingAvg, size, title, downloads } =
    singleApp;

  const [installed, setInstalled] = useState(false);

  const handleInstallation = (id) => {
    addToStoreDB(id);
    setInstalled(true);
  };

  return (
    <div className="m-14">
      <div className="flex flex-col md:flex-row gap-10">
        <figure>
          <img className="w-[250px]" src={image} alt="" />
        </figure>
        <div>
          <h2 className="font-bold text-3xl">SmPlan: {title}</h2>
          <p className="text-[#627382]">
            Developed by <span className="text-blue-500">productive.io</span>
          </p>
          <div className="max-w-[500px] flex gap-14 my-4">
            <div>
              <p>
                <img src={download} alt="" />
                Downloads
              </p>
              <h3 className="font-bold text-3xl">{downloads}M</h3>
            </div>
            <div>
              <p>
                <img src={rating} alt="" />
                Average Ratings
              </p>
              <h3 className="font-bold text-3xl">{ratingAvg}M</h3>
            </div>
            <div>
              <p>
                <img src={review} alt="" />
                Total Review
              </p>
              <h3 className="font-bold text-3xl">{reviews}M</h3>
            </div>
          </div>
          <button
            onClick={() => handleInstallation(id)}
            className={`rounded-sm px-6 py-2 ${
              installed
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-600 text-white"
            }`}
            disabled={installed}
          >
            {installed ? "Installed" : `Install Now (${size})`}
          </button>
        </div>
      </div>
      <div>
        <h3 className="font-bold text-2xl pt-10">Description</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;

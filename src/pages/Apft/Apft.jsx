import React from "react";
import { Star } from "lucide-react";
import { Download } from "lucide-react";
import { Link } from "react-router";

const Apft = ({ singleApft }) => {
  const { image, title, ratingAvg, reviews, id } = singleApft;
  return (
    <Link to={`/appDetails/${id}`}>
      <div className="flex-1 mt-10">
        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img className="w-9/12 h-50 pt-4" src={image} alt="Loading" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">App: {title}</h2>
            <div className="card-actions justify-between">
              <div className="badge badge-outline text-[#00D390] bg-[#F1F5E8]">
                <Download />
                {reviews}M
              </div>
              <div className="badge badge-outline text-[#FF8811] bg-[#FFF0E1]">
                <Star />
                {ratingAvg}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Apft;

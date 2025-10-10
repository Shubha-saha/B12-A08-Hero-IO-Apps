import React from "react";
import image from "../../assets/error-404.png";

const ErrorPage = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <img src={image} alt="" />
      <button className="bg-blue-600 text-white px-4 py-1 rounded-xl">
        <a href="http://localhost:5173/">Go Back</a>
      </button>
    </div>
  );
};

export default ErrorPage;

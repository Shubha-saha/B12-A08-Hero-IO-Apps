import React from "react";
import Banner from "../../components/Banner/Banner";
import { useLoaderData, useNavigate } from "react-router";
import Softs from "../Softs/Softs";

const Home = () => {
  const data = useLoaderData();
  const navigate = useNavigate();

  const handleShowAll = () => {
    navigate("/apps");
  };

  console.log(data);
  return (
    <div className="mt-14">
      <Banner></Banner>
      <Softs data={data} page="home"></Softs>
      <div className="navbar-end mt-4">
        <a
          onClick={handleShowAll}
          className="btn bg-gradient-to-l from-blue-600 to-blue-800 text-white"
        >
          Show All
        </a>
      </div>
    </div>
  );
};

export default Home;

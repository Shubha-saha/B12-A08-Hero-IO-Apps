import React from "react";
// import Softs from "../Softs/Softs";
import { useLoaderData } from "react-router";
import Apfts from "../Apfts/Apfts";

const Apps = () => {
  const data = useLoaderData();
  return (
    <div>
      <Apfts data={data} page="apps"></Apfts>
    </div>
  );
};

export default Apps;

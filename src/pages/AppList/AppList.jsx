import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoreApp } from "../../utility/addToDB";
import Ap from "../Ap/Ap";

const AppList = () => {
  const [appList, setAppList] = useState([]);
  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    const storedAppData = getStoreApp();
    const convertedStoredApps = storedAppData.map((id) => parseInt(id));
    const myAppList = data.filter((app) =>
      convertedStoredApps.includes(app.id)
    );
    setAppList(myAppList);
  }, []);

  return (
    <div>
      <div className="flex justify-between">
        <h2>{appList.length} Apps Found</h2>
        <select
          defaultValue="Pick a color"
          className="select appearance-none w-30"
        >
          <option disabled={true}>Sort By</option>
          <option>Ratting</option>
          <option>Review</option>
        </select>
      </div>
      <div>
        {appList.map((a) => (
          <Ap key={a.id} insApp={a}></Ap>
        ))}
        <figure>
          <img src="" alt="" />
        </figure>
      </div>
    </div>
  );
};

export default AppList;

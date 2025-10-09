const getStoreApp = () => {
  const storeAppSTR = localStorage.getItem("appList");

  if (storeAppSTR) {
    const storeAppData = JSON.parse(storeAppSTR);
    return storeAppData;
  } else {
    return [];
  }
};

const addToStoreDB = (id) => {
  const storeAppData = getStoreApp();

  if (storeAppData.includes(id)) {
    console.log("hello");
    alert("already exist");
  } else {
    storeAppData.push(id);
    const data = JSON.stringify(storeAppData);
    localStorage.setItem("appList", data);
  }
};

export { addToStoreDB, getStoreApp };

const getStoreApp = () => {
  const storeAppSTR = localStorage.getItem("appList");
  if (storeAppSTR) {
    return JSON.parse(storeAppSTR);
  } else {
    return [];
  }
};

const addToStoreDB = (id) => {
  const storeAppData = getStoreApp();
  const numericId = parseInt(id);
  const numericStoredData = storeAppData.map((item) => parseInt(item));

  if (numericStoredData.includes(numericId)) {
    alert("Already installed!");
  } else {
    const updatedData = [...numericStoredData, numericId];
    localStorage.setItem("appList", JSON.stringify(updatedData));
    alert("App installed successfully!");
  }
};

const removeApp = (id) => {
  const storeAppData = getStoreApp();
  const numericId = parseInt(id);
  const remaining = storeAppData.filter(
    (appId) => parseInt(appId) !== numericId
  );
  localStorage.setItem("appList", JSON.stringify(remaining));
};

export { addToStoreDB, getStoreApp, removeApp };

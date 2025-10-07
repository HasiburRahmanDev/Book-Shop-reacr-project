const getStoredBook = () => {
  const bookSTR = localStorage.getItem("readList");

  if (bookSTR) {
    const storedBookData = JSON.parse(bookSTR);
    return storedBookData;
  } else {
    return [];
  }
};

const storeToDb = (id) => {
  const storedBookData = getStoredBook();
  if (storedBookData.includes(id)) {
    console.log("hello");
    alert("this id is already exists");
  } else {
    storedBookData.push(id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readList", data);
  }
};

export { storeToDb, getStoredBook };

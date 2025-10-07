import React, { useEffect } from "react";
import { useLoaderData } from "react-router";
import { getStoredBook } from "../../utility/addToDB";

const ReadList = () => {
  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedStoredBookData = storedBookData.map((id) => parseInt(id));
    console.log(convertedStoredBookData);
    const myReadList = data.filter((book) =>
      convertedStoredBookData.includes(book.bookId)
    );
    console.log(myReadList);
  }, []);

  return (
    <div>
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Read List"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Books those has been read
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Wish List"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Books those has been wishing to read.
        </div>
      </div>
    </div>
  );
};

export default ReadList;

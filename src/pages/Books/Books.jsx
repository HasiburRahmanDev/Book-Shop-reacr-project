import React from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  return (
    <div>
      <h1>all books</h1>
      <div className="grid grid-cols-3 gap-12">
        {data.map((singleBook) => (
          <Book key={singleBook.bookId} singleBook={singleBook}></Book>
        ))}
      </div>
    </div>
  );
};

export default Books;

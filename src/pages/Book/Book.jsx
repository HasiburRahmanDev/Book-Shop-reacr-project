import React from "react";

const Book = ({ singleBook }) => {
  const { author, bookName, category, image, publisher, rating, review } =
    singleBook;

  console.log(singleBook);
  return (
    <div className="card bg-base-100 w-96 shadow-sm rounded-2xl">
      <figure className="px-8 py-3 bg-gray-100 w-2/3 mx-auto">
        <img className="p-5 h-[300px] rounded-2xl" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{bookName}</h2>
        <p>Author: {author}</p>
        <p>category: {category}</p>
        <p>publisher: {publisher}</p>
        <p>rating: {rating}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Book;

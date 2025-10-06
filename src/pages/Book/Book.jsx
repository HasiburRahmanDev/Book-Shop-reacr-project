import React from "react";
import { CiStar } from "react-icons/ci";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const { author, bookName, bookId, category, image, publisher, rating } =
    singleBook;

  console.log(singleBook);
  return (
    <Link to={`/book-details/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm rounded-2xl">
        <figure className="px-8 py-3 bg-gray-100 w-2/3 mx-auto">
          <img className="p-5 h-[300px] rounded-2xl" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{bookName}</h2>
          <p>Author: {author}</p>
          <p>category: {category}</p>
          <p>publisher: {publisher}</p>
          <p className="flex items center">
            rating: {rating} <CiStar />
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;

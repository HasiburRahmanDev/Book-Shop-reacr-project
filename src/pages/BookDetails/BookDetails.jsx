import React from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { storeToDb } from "../../utility/addToDB";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  const { bookName, image, review, publisher, rating } = singleBook;

  const handleMarkAsRead = (id) => {
    //stored with id
    // where to store
    // array or collection
    // if book already exist then show an alert
    // if book is not exist then push the data
    storeToDb(id);
  };
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {bookName}
          <div className="badge badge-secondary">NEW</div>
        </h2>
        <p>{review}</p>
        <div className="card-actions justify-end">
          <button
            onClick={() => handleMarkAsRead(id)}
            className="btn btn-accent"
          >
            Mark as Read
          </button>
          <button className="btn btn-active">Wish as Read</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

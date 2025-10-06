import React from "react";
import bookImg from "../../assets/books.jpg";
const Banner = () => {
  return (
    <div className="flex justify-around items-center rounded-2xl my-5">
      <div>
        <h1 className="text-5xl my-5">
          Books to freshen up <br />
          your bookshelf
        </h1>
        <button className="btn btn-primary"> View The List</button>
      </div>
      <div>
        <img className="rounded-2xl" src={bookImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;

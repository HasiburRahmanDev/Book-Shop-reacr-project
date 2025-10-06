import React from "react";
import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer";
import NavBar from "../../components/Header/NavBar";

const Root = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;

import React from "react";
import ReactDom from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Count from "./components/Count";



const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
      {/* <Count /> */}
    </div>
  );
};


const root = ReactDom.createRoot(document.querySelector("#root"));
root.render(<App />);

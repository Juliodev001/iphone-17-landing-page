import Colors from "./components/Colors";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Highlights from "./components/HighLights";
import Intro from "./components/Intro";
import NavBar from "./components/NavBar";
import React from "react";

const App = () => {
  return (
    <div>
      <h1>iPhone 17 Pro</h1>
      <NavBar />
      <Hero />
      <Intro />
      <Highlights />
      <Colors />
      <Footer />
    </div>
  );
};

export default App;

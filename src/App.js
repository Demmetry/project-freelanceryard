import React from "react";
import "./App.css";
import Hero from "./components/Hero";
import ProgressSection from "./components/ProgressSection";
import DonateSection from "./components/DonateSection";
import VolunteerForm from "./components/VolunteerForm";

function App() {
  return (
    <div className="page">
      <Hero />
      <ProgressSection />
      <DonateSection />
      <VolunteerForm />
    </div>
  );
}

export default App;

import React from "react";
import "./ProgressSection.css";

function ProgressSection() {
  return (
    <section className="progress">
      <h2>Campaign Progress</h2>

      <div className="bar-box">
        <label>Tree Planting (72%)</label>
        <progress value="72" max="100"></progress>
      </div>

      <div className="bar-box">
        <label>Clean Water Project (40%)</label>
        <progress value="40" max="100"></progress>
      </div>

      <div className="bar-box">
        <label>Recycling Program (55%)</label>
        <progress value="55" max="100"></progress>
      </div>
    </section>
  );
}

export default ProgressSection;

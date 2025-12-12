import React from "react";
import "./DonateSection.css";

function DonateSection() {
  return (
    <section className="donate">
      <h2>Support Our Mission</h2>
      <div className="donate-buttons">
        <button>$5</button>
        <button>$10</button>
        <button>$25</button>
        <button>$50</button>
        <button>Other</button>
      </div>
    </section>
  );
}

export default DonateSection;

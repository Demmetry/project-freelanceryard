import React, { useState } from "react";
import "./VolunteerForm.css";

function VolunteerForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for volunteering!");
  };

  return (
    <section className="volunteer">
      <h2>Become a Volunteer</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Why do you want to volunteer?"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Join Us</button>
      </form>
    </section>
  );
}

export default VolunteerForm;

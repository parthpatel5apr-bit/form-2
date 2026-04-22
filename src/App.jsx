import React, { useState } from "react";

function App() {
  const [form, setform] = useState({
    name: "",
    gender: "",
    email: "",
    course: "",
  });

  const handlechange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Students</h1>

      <form onSubmit={handlesubmit}>
        
        {/* Name */}
        <label htmlFor="name">Student Name:</label><br />
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handlechange}
        />
        <br /><br />

        {/* Gender */}
        <label>Gender:</label><br />
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={handlechange}
        /> Male

        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={handlechange}
        /> Female
        <br /><br />

        {/* Email */}
        <label htmlFor="email">Email:</label><br />
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handlechange}
        />
        <br /><br />

        {/* Course */}
        <label htmlFor="course">Course:</label><br />
        <select
          id="course"
          name="course"
          value={form.course}
          onChange={handlechange}
        >
          <option value="">Select Course</option>
          <option value="BCA">BCA</option>
          <option value="BCOM">BCOM</option>
          <option value="BSc">BSc</option>
          <option value="BBA">BBA</option>
        </select>

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
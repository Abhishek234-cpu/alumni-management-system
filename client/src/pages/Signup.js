import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "../../components/shared/PageLayout";
import CardContainer from "../../components/shared/CardContainer";
import GradientButton from "../../components/shared/GradientButton";
import FormInput from "../../components/shared/FormInput";
import { MenuItem, FormControl, InputLabel, Select } from "@mui/material";

const Signup = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    yearofadmission: "",
    yearofgrad: "",
    department: "",
    dateofbirth: "",
    employed: "",
    designation: "",
    companyname: "",
    companylocation: "",
    about: "",
    password: "",
    cpassword: "",
    role: "student"
  });

  const handleInputs = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (user.password !== user.cpassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);

      alert("Registration successful");

      navigate("/");

    } catch (err) {

      console.error(err);
      alert("Registration failed");

    }
  };

  return (

    <PageLayout title="Signup">

      <CardContainer>

        <form onSubmit={handleSubmit}>

          <FormInput
            label="First Name"
            name="firstname"
            value={user.firstname}
            onChange={handleInputs}
          />

          <FormInput
            label="Last Name"
            name="lastname"
            value={user.lastname}
            onChange={handleInputs}
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            value={user.email}
            onChange={handleInputs}
          />

          <FormInput
            label="Phone"
            name="phone"
            value={user.phone}
            onChange={handleInputs}
          />

          {/* ROLE DROPDOWN */}

          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Role</InputLabel>

            <Select
              name="role"
              value={user.role}
              label="Role"
              onChange={handleInputs}
            >

              <MenuItem value="student">Student</MenuItem>
              <MenuItem value="alumni">Alumni</MenuItem>
              <MenuItem value="faculty">Faculty</MenuItem>

            </Select>

          </FormControl>

          <FormInput
            label="Password"
            name="password"
            type="password"
            value={user.password}
            onChange={handleInputs}
          />

          <FormInput
            label="Confirm Password"
            name="cpassword"
            type="password"
            value={user.cpassword}
            onChange={handleInputs}
          />

          <GradientButton type="submit" sx={{ mt: 3 }}>
            Register
          </GradientButton>

          <p style={{ marginTop: "20px", textAlign: "center" }}>
            Already have an account? <Link to="/">Login</Link>
          </p>

        </form>

      </CardContainer>

    </PageLayout>

  );
};

export default Signup;
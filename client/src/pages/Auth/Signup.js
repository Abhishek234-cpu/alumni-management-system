import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "../../components/shared/PageLayout";
import CardContainer from "../../components/shared/CardContainer";
import GradientButton from "../../components/shared/GradientButton";
import FormInput from "../../components/shared/FormInput";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Typography,
  Box
} from "@mui/material";

const Signup = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    dateofbirth: "",
    phone: "",
    yearofadmission: "",
    yearofgrad: "",
    department: "",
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

        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            mb: 3,
            fontWeight: 600
          }}
        >
          Create Your Account
        </Typography>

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

          {/* FIXED DOB FIELD */}

          <TextField
            fullWidth
            type="date"
            label="Date of Birth"
            name="dateofbirth"
            value={user.dateofbirth}
            onChange={handleInputs}
            InputLabelProps={{ shrink: true }}
            sx={{ mt: 2 }}
          />

          <FormInput
            label="Phone"
            name="phone"
            value={user.phone}
            onChange={handleInputs}
          />

          <FormInput
            label="Year of Admission"
            name="yearofadmission"
            value={user.yearofadmission}
            onChange={handleInputs}
          />

          <FormInput
            label="Year of Graduation"
            name="yearofgrad"
            value={user.yearofgrad}
            onChange={handleInputs}
          />

          <FormInput
            label="Department"
            name="department"
            value={user.department}
            onChange={handleInputs}
          />

          <FormInput
            label="Employment Status"
            name="employed"
            value={user.employed}
            onChange={handleInputs}
          />

          <FormInput
            label="Designation"
            name="designation"
            value={user.designation}
            onChange={handleInputs}
          />

          <FormInput
            label="Company Name"
            name="companyname"
            value={user.companyname}
            onChange={handleInputs}
          />

          <FormInput
            label="Company Location"
            name="companylocation"
            value={user.companylocation}
            onChange={handleInputs}
          />

          <FormInput
            label="About"
            name="about"
            value={user.about}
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

          <Box sx={{ mt: 3 }}>

            <GradientButton type="submit">
              Register
            </GradientButton>

          </Box>

          <Typography
            sx={{
              textAlign: "center",
              mt: 2
            }}
          >
            Already have an account? <Link to="/">Login</Link>
          </Typography>

        </form>

      </CardContainer>

    </PageLayout>

  );
};

export default Signup;
import React, { useEffect, useState } from "react";
import profile from "../images/profile.png";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();
  const [userData, setUserData] = useState({});

  const callAboutPage = async () => {
    try {

      const res = await fetch("/about", {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        credentials: "include"
      });

      const data = await res.json();
      setUserData(data);

      if (res.status !== 200) {
        throw new Error("User not authenticated");
      }

    } catch (err) {
      console.log(err);
      navigate("/signin");
    }
  };

  useEffect(() => {
    callAboutPage();
  }, []);

  return (
    <>
      <div className="container emp_profile">
        <form method="GET">

          <div className="row">

            <div className="col-md-4">
              <div className="profile-img">
                <img src={profile} alt="profile" />
              </div>
            </div>

            <div className="col-md-6">
              <div className="profile-head">
                <h5>{userData.firstname + " " + userData.lastname}</h5>
                <h6>{userData.designation + " at " + userData.companyname}</h6>
              </div>
            </div>

            <div className="col-md-2">
              <input
                type="submit"
                className="profile-edit-btn"
                name="btnAddmore"
                value="Edit Profile"
              />
            </div>

          </div>


          <div className="row">

            {/* Left Side Links */}

            <div className="col-md-4">
              <div className="profile-work">

                <p>Work link</p>

                <a href="http://github.com" target="_blank" rel="noreferrer">
                  Github
                </a>
                <br />

                <a href="http://gitlab.com" target="_blank" rel="noreferrer">
                  GitLab
                </a>
                <br />

                <a href="http://instagram.com" target="_blank" rel="noreferrer">
                  Instagram
                </a>

              </div>
            </div>


            {/* Right Side Data */}

            <div className="col-md-8 pl-5 about-info">

              <div className="row">
                <div className="col-md-6">
                  <label>ID</label>
                </div>
                <div className="col-md-6">
                  <p>{userData._id}</p>
                </div>
              </div>


              <div className="row mt-3">
                <div className="col-md-6">
                  <label>Email</label>
                </div>
                <div className="col-md-6">
                  <p>{userData.email}</p>
                </div>
              </div>


              <div className="row mt-3">
                <div className="col-md-6">
                  <label>Phone</label>
                </div>
                <div className="col-md-6">
                  <p>{userData.phone}</p>
                </div>
              </div>


              <div className="row mt-3">
                <div className="col-md-6">
                  <label>Location</label>
                </div>
                <div className="col-md-6">
                  <p>{userData.companylocation}</p>
                </div>
              </div>


              <div className="row mt-3">
                <div className="col-md-6">
                  <label>About</label>
                </div>
                <div className="col-md-6">
                  <p>{userData.about}</p>
                </div>
              </div>

            </div>

          </div>

        </form>
      </div>
    </>
  );
};

export default About;
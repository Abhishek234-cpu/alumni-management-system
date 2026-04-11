import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import "../App.css";

const Logout = () => {

  const { dispatch } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/logout", {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      credentials: "include"
    })
      .then(() => {
        dispatch({ type: "USER", payload: false });
        navigate("/signin", { replace: true });
      })
      .catch((err) => console.log(err));
  }, [dispatch, navigate]);

  return (
    <h2 style={{ textAlign: "center", marginTop: "50px" }}>
      Logging out...
    </h2>
  );
};

export default Logout;
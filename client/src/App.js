import React, { createContext, useReducer } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Layout */
import Layout from "./components/layout/Layout";
import RoleGuard from "./components/auth/RoleGuard";

/* Components */
import Errorpage from "./components/Errorpage";
import About from "./components/About";
import Contact from "./components/Contact";
import Logout from "./components/Logout";

/* Auth */
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";

/* Dashboard */
import Dashboard from "./pages/Dashboard/Dashboard";

/* Profile */
import Profile from "./pages/Profile/Profile";

/* Portal Sections */
import Mentors from "./pages/Networking/Mentors";
import Jobs from "./pages/Jobs/Job";

/* Success / Events */
import Leaderboard from "./components/Leaderboard";
import CareerTimeline from "./components/CareerTimeline";

/* Additional Pages */
import Donations from "./pages/Donations/Donations";
import SuccessStories from "./pages/Success/SuccessStories";
import Feedback from "./pages/Feedback/Feedback";

/* Reducer */
import { initialState, reducer } from "./reducer/UseReducer";

export const UserContext = createContext();

const App = () => {

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <Router>
      <UserContext.Provider value={{ state, dispatch }}>

        <Routes>

          {/* LOGIN */}
          <Route path="/" element={<Login />} />

          {/* SIGNUP */}
          <Route path="/signup" element={<Signup />} />

          {/* MAIN APP LAYOUT */}
          <Route element={<Layout />}>

            {/* Dashboard - all roles */}
            <Route
              path="/dashboard"
              element={
                <RoleGuard allowedRoles={["student", "alumni", "faculty"]}>
                  <Dashboard />
                </RoleGuard>
              }
            />

            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* STUDENT PAGES */}
            <Route
              path="/networking"
              element={
                <RoleGuard allowedRoles={["student"]}>
                  <Mentors />
                </RoleGuard>
              }
            />

            <Route
              path="/jobs"
              element={
                <RoleGuard allowedRoles={["student"]}>
                  <Jobs />
                </RoleGuard>
              }
            />

            <Route
              path="/feedback"
              element={
                <RoleGuard allowedRoles={["student"]}>
                  <Feedback />
                </RoleGuard>
              }
            />

            <Route
              path="/leaderboard"
              element={
                <RoleGuard allowedRoles={["student"]}>
                  <Leaderboard />
                </RoleGuard>
              }
            />

            <Route
              path="/career-timeline"
              element={
                <RoleGuard allowedRoles={["student"]}>
                  <CareerTimeline />
                </RoleGuard>
              }
            />

            {/* ALUMNI PAGES */}

            <Route
              path="/post-job"
              element={
                <RoleGuard allowedRoles={["alumni"]}>
                  <div>Post Job Page</div>
                </RoleGuard>
              }
            />

            <Route
              path="/donations"
              element={
                <RoleGuard allowedRoles={["alumni"]}>
                  <Donations />
                </RoleGuard>
              }
            />

            <Route
              path="/add-timeline"
              element={
                <RoleGuard allowedRoles={["alumni"]}>
                  <div>Add Timeline Page</div>
                </RoleGuard>
              }
            />

            <Route
              path="/post-events"
              element={
                <RoleGuard allowedRoles={["alumni"]}>
                  <div>Post Events Page</div>
                </RoleGuard>
              }
            />

            {/* FACULTY PAGES */}

            <Route
              path="/events"
              element={
                <RoleGuard allowedRoles={["faculty"]}>
                  <div>Events Page</div>
                </RoleGuard>
              }
            />

            <Route
              path="/announcements"
              element={
                <RoleGuard allowedRoles={["faculty"]}>
                  <div>Announcements Page</div>
                </RoleGuard>
              }
            />

            {/* COMMON PAGES */}
            <Route path="/success" element={<SuccessStories />} />
            <Route path="/logout" element={<Logout />} />

          </Route>

          {/* 404 */}
          <Route path="*" element={<Errorpage />} />

        </Routes>

      </UserContext.Provider>
    </Router>
  );
};

export default App;
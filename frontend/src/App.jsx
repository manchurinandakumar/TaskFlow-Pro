 import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Task from "./pages/Task";
import NotFound from "./pages/NotFound";

import { saveProfile } from "./redux/actions/authActions";

function App() {
  const authState = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    document.title = "TaskFlow";
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    dispatch(saveProfile(token));
  }, [authState.isLoggedIn, dispatch]);

  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Signup */}
        <Route
          path="/signup"
          element={
            authState.isLoggedIn ? <Navigate to="/" /> : <Signup />
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Add Task */}
        <Route
          path="/tasks/add"
          element={
            authState.isLoggedIn ? (
              <Task />
            ) : (
              <Navigate
                to="/login"
                state={{ redirectUrl: "/tasks/add" }}
              />
            )
          }
        />

        {/* Edit Task */}
        <Route
          path="/tasks/:taskId"
          element={
            authState.isLoggedIn ? (
              <Task />
            ) : (
              <Navigate
                to="/login"
                state={{ redirectUrl: window.location.pathname }}
              />
            )
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
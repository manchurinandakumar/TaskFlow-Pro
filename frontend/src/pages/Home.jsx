 import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Tasks from "../components/Tasks";
import MainLayout from "../layouts/MainLayout";

const Home = () => {
  const authState = useSelector((state) => state.authReducer);
  const { isLoggedIn } = authState;

  useEffect(() => {
    document.title = isLoggedIn
      ? "TaskFlow Dashboard"
      : "TaskFlow | Smart Task Management";
  }, [isLoggedIn]);

  return (
    <MainLayout>
      {!isLoggedIn ? (
        <div className="min-h-[85vh] bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 flex items-center justify-center px-6">
          <div className="text-center text-white max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              🚀 Welcome to TaskFlow
            </h1>

            <p className="text-xl text-gray-200 mb-8">
              Organize your work, manage daily tasks, and increase your
              productivity with our modern Task Management System.
            </p>

            <Link
              to="/signup"
              className="inline-block bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
            >
              Get Started →
            </Link>
          </div>
        </div>
      ) : (
        <Tasks />
      )}
    </MainLayout>
  );
};

export default Home;
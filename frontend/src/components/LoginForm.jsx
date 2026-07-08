import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import validateManyFields from "../validations";
import Input from "./utils/Input";
import { useDispatch, useSelector } from "react-redux";
import { postLoginData } from "../redux/actions/authActions";
import Loader from "./utils/Loader";

const LoginForm = ({ redirectUrl }) => {
  const [formErrors, setFormErrors] = useState({});

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const authState = useSelector((state) => state.authReducer);
  const { loading, isLoggedIn } = authState;

  const dispatch = useDispatch();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(redirectUrl || "/");
    }
  }, [isLoggedIn, navigate, redirectUrl]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateManyFields("login", formData);

    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(
        errors.reduce(
          (total, obj) => ({
            ...total,
            [obj.field]: obj.err,
          }),
          {}
        )
      );

      return;
    }

    dispatch(postLoginData(formData.email, formData.password));
  };

  const fieldError = (field) => (
    <p
      className={`mt-2 text-red-500 text-sm ${
        formErrors[field] ? "block" : "hidden"
      }`}
    >
      <i className="fa-solid fa-circle-exclamation mr-2"></i>
      {formErrors[field]}
    </p>
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8"
      >
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="text-center mb-8">

              <h1 className="text-4xl font-bold text-slate-800">
                🚀 TaskFlow
              </h1>

              <p className="text-gray-500 mt-2">
                Smart Task Management System
              </p>

              <h2 className="mt-6 text-xl font-semibold text-gray-700">
                Welcome Back
              </h2>

              <p className="text-gray-500 text-sm">
                Login to continue
              </p>

            </div>

            <div className="mb-5">

              <label
                htmlFor="email"
                className="font-medium text-gray-700"
              >
                Email Address
              </label>

              <Input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                placeholder="Enter your email"
                onChange={handleChange}
              />

              {fieldError("email")}

            </div>

            <div className="mb-6">

              <label
                htmlFor="password"
                className="font-medium text-gray-700"
              >
                Password
              </label>

              <Input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                placeholder="Enter your password"
                onChange={handleChange}
              />

              {fieldError("password")}

            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-xl shadow-md"
            >
              Login
            </button>

            <div className="text-center mt-6">

              <p className="text-gray-600">
                Don't have an account?
              </p>

              <Link
                to="/signup"
                className="text-blue-600 font-semibold hover:text-blue-800"
              >
                Create Account
              </Link>

            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
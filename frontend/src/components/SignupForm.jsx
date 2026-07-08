 import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import validateManyFields from "../validations";
import Input from "./utils/Input";
import Loader from "./utils/Loader";

const SignupForm = () => {
  const [formErrors, setFormErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [fetchData, { loading }] = useFetch();

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateManyFields("signup", formData);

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

    const config = {
      url: "/auth/signup",
      method: "post",
      data: formData,
    };

    fetchData(config).then(() => {
      navigate("/login");
    });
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
    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 flex items-center justify-center px-4">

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
                Create Account
              </h2>

              <p className="text-gray-500 text-sm">
                Join TaskFlow and organize your work.
              </p>

            </div>

            <div className="mb-5">

              <label
                htmlFor="name"
                className="font-medium text-gray-700"
              >
                Full Name
              </label>

              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                placeholder="Enter your name"
                onChange={handleChange}
              />

              {fieldError("name")}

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
                placeholder="Create a password"
                onChange={handleChange}
              />

              {fieldError("password")}

            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-lg transition duration-300"
            >
              Create Account
            </button>

            <div className="text-center mt-6">

              <p className="text-gray-600">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:text-blue-800"
              >
                Login Here
              </Link>

            </div>

          </>
        )}
      </form>
    </div>
  );
};

export default SignupForm;
import React from "react";

const Greeting = ({ name }) => {
  const hour = new Date().getHours();

  let greeting = "Good Evening";
  let emoji = "🌙";

  if (hour < 12) {
    greeting = "Good Morning";
    emoji = "🌅";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
    emoji = "☀️";
  }

  const today = new Date();

  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white rounded-2xl shadow-xl p-8">

      <div className="flex flex-col md:flex-row md:justify-between md:items-center">

        <div>

          <h2 className="text-4xl font-bold">
            {emoji} {greeting},
          </h2>

          <h1 className="text-3xl font-semibold mt-2 text-blue-300">
            {name}
          </h1>

          <p className="text-gray-300 mt-3">
            {today.toLocaleDateString("en-IN", options)}
          </p>

        </div>

        <div className="mt-6 md:mt-0">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
          />

        </div>

      </div>

    </div>
  );
};

export default Greeting;
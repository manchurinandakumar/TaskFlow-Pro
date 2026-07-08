import React, { useEffect, useState } from "react";

const LiveClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center">

      <h3 className="text-lg font-semibold text-gray-600">
        Current Time
      </h3>

      <h1 className="text-5xl font-bold text-blue-600 mt-3">
        {time.toLocaleTimeString()}
      </h1>

      <p className="text-gray-500 mt-2">
        Live Digital Clock
      </p>

    </div>
  );
};

export default LiveClock;
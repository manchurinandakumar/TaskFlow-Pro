import React from "react";
import Greeting from "./Greeting";
import LiveClock from "./LiveClock";

const DashboardHeader = ({ user }) => {
  return (
    <div className="grid lg:grid-cols-3 gap-6 mb-8">

      <div className="lg:col-span-2">
        <Greeting name={user?.name || "User"} />
      </div>

      <div>
        <LiveClock />
      </div>

    </div>
  );
};

export default DashboardHeader;
import React from "react";
import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div className="flex flex-col h-full bg-popx-bg font-rubik">
      <div className="flex-grow flex flex-col justify-end px-5 pb-10">
          <h1 className="text-[28px] leading-tight font-medium text-[#1D2226] mb-1">
            Welcome to PopX
          </h1>
          <p className="text-gray-500 text-[18px] mb-10 text-left pr-10">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        <Link
          to="/register"
          className="bg-popx-purple text-white text-[16px] py-[14px] rounded-md text-center font-medium mb-4"
        >
          Create Account
        </Link>

        <Link
          to="/login"
          className="bg-popx-purple-light text-[16px] text-popx-text py-[14px] rounded-md text-center font-medium"
        >
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
};

export default WelcomePage;

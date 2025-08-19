import React, { useState } from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt", { email, password });
  };

  return (
    <div className="flex flex-col h-full p-8 bg-popx-bg font-rubik">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2 text-left pr-[100px]">Signin to your PopX account</h1>
        <p className="text-gray-500 text-left pr-[100px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-4 relative">
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-popx-bg p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple"
            required
            placeholder="Enter email address"
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-sm bg-popx-bg"
            htmlFor="email"
          >
            Email Address
          </label>
        </div>

        <div className="mb-6 relative">
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-popx-bg p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple"
            required
            placeholder="Enter Password"
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-sm bg-popx-bg"
            htmlFor="password"
          >
            Password
          </label>
        </div>

        <Link
          to="/account"
          className="bg-gray-300 text-gray-500 py-3 rounded-md text-center font-medium"
        >
          Login
        </Link>
      </form>
    </div>
  );
};

export default LoginPage;

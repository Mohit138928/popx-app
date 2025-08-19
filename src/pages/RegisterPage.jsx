import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "Marry Doe",
    phone: "Marry Doe",
    email: "MarryDoe@gmail.com",
    password: "Marry Doe",
    company: "Marry Doe",
    isAgency: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      isAgency: e.target.value === "yes",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration data:", formData);
    navigate("/account");
  };

  return (
    <div className="flex flex-col h-full p-5 bg-popx-bg font-rubik">
      <div className="mb-6">
        <h1 className="text-2xl font-medium mb-4 text-left pr-[150px]">
          Create your PopX account
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-4 relative">
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-2 bg-popx-bg border border-[#CBCBCB] rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple text-[#1D2226]"
            required
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-[13px] bg-popx-bg"
            htmlFor="fullName"
          >
            Full Name<span className="text-red-500">*</span>
          </label>
        </div>

        <div className="mb-4 relative">
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="w-full bg-popx-bg p-2 border border-[#CBCBCB] rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple text-[#1D2226]"
            required
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-[13px] bg-popx-bg"
            htmlFor="phone"
          >
            Phone number<span className="text-red-500">*</span>
          </label>
        </div>

        <div className="mb-4 relative">
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-popx-bg p-2 border border-[#CBCBCB] rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple text-[#1D2226]"
            required
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-[13px] bg-popx-bg"
            htmlFor="email"
          >
            Email address<span className="text-red-500">*</span>
          </label>
        </div>

        <div className="mb-4 relative">
          <input
            id="password"
            name="password"
            type="text"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-popx-bg p-2 border border-[#CBCBCB] rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple text-[#1D2226]"
            required
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-[13px] bg-popx-bg"
            htmlFor="password"
          >
            Password<span className="text-red-500">*</span>
          </label>
        </div>

        <div className="mb-4 relative">
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            className="w-full bg-popx-bg p-2 border border-[#CBCBCB] rounded-md focus:outline-none focus:ring-1 focus:ring-popx-purple text-[#1D2226]"
          />
          <label
            className="absolute -top-[10px] left-3 px-1 text-popx-purple text-[13px] bg-popx-bg"
            htmlFor="company"
          >
            Company name
          </label>
        </div>

        <div className="mb-8">
          <p className="block text-popx-purple text-[13px] text-black mb-2">
            Are you an Agency?<span className="text-red-500">*</span>
          </p>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={formData.isAgency}
                onChange={handleRadioChange}
                className="mr-2 h-4 w-4 accent-popx-purple text-[14px]"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={!formData.isAgency}
                onChange={handleRadioChange}
                className="mr-2 h-4 w-4 text-[14px]"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="bg-popx-purple text-white py-3 rounded-md text-center font-medium mt-60"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;

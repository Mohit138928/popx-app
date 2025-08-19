import React from "react";
import { FaCamera } from "react-icons/fa";

const AccountPage = () => {
  return (
    <div className="flex flex-col h-full bg-popx-bg font-rubik">
      <div className="bg-white p-5 mb-3 shadow-md">
        <h1 className="text-[18px] font-medium text-left">Account Settings</h1>
      </div>

      <div className="p-5">
        <div className="flex items-center">
          <div className="relative mr-4">
            <img
              src="./images/Ellipse 114@2x.png"
              alt="Profile"
              className="w-16 h-16 rounded-full bg-gray-300"
            />
            <div className="absolute bottom-0 right-0 bg-popx-purple text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
              <FaCamera className="w-2" />
            </div>
          </div>

          <div className="">
            <p className="text-[15px] font-medium">Marry Doe</p>
            <p className="text-[14px] text-gray-600">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="mt-6 text-gray-700 text-left text-[13px]">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>

        {/* First dotted line */}
        <div className="border-t border-dashed border-gray-300 my-8 mx-[-20px]"></div>

        {/* Empty space where content would be between the two dotted lines */}
        <div className="h-[460px]"></div>

        {/* Second dotted line */}
        <div className="border-t border-dashed border-gray-300 mb-8 mx-[-20px]"></div>
      </div>
    </div>
  );
};

export default AccountPage;

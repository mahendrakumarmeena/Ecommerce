import React, { Fragment } from "react";
import { FaCheck } from "react-icons/fa";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const steps = [
  { id: 1, title: "Cart", path: "/checkout/cart" },
  { id: 2, title: "Address", path: "/checkout/address" },
  { id: 3, title: "Summary", path: "/checkout/summary" },
  { id: 4, title: "Payment", path: "/checkout/payment" },
];

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // find current step from path
  const currentStep =
    steps.find((s) => location.pathname.startsWith(s.path))?.id || 1;

  return (
    <div className="p-4">
      {/* Progress Stepper */}
      <div className="flex md:ml-72 sm:ml-auto items-center justify-center mb-3 w-[50%]">
        {steps.map((item) => (
          <Fragment key={item.id}>
            <div
              onClick={() => navigate(item.path)} // allow clicking step circles
              className={`grid place-items-center aspect-square rounded-full w-[34px] border select-none cursor-pointer
                ${item.id < currentStep && "bg-blue-500 text-white"}
                ${item.id === currentStep && "border-yellow-50 bg-yellow-900 text-yellow-50"}
                ${item.id > currentStep && "border-gray-600 bg-gray-700 text-gray-300"}
              `}
            >
              {item.id < currentStep ? <FaCheck /> : item.id}
            </div>

            {item.id !== steps.length && (
              <div
                className={`h-[2px] w-[33%] border-b-2 border-dashed self-center
                  ${item.id < currentStep ? "border-blue-500" : "border-gray-500"}
                `}
              />
            )}
          </Fragment>
        ))}
      </div>

      {/* Step Titles (Desktop) */}
      <div className="mb-4 md:ml-72 sm:ml-auto items-center hidden md:flex w-[50%] justify-between">
        {steps.map((item) => (
          <div
            key={item.id}
            className={` text-center text-sm uppercase tracking-wider
              ${item.id <= currentStep ? "text-blue-600" : "text-gray-500"}
            `}
          >
            {item.title}
          </div>
        ))}
      </div>

      {/* Step Title (Mobile) */}
      <div className="md:hidden font-semibold mb-3 text-xl w-[50%] text-center">
        {steps.find((s) => s.id === currentStep)?.title}
      </div>

      <div className="border-b border-gray-400 mb-3" />

      {/* Render the correct child page */}
      <Outlet />
    </div>
  );
};

export default Checkout;

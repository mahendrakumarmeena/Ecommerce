import React from "react";

const CalculateDiscount = ({ SP = 0, P = 0 }) => {
  if (!P || P <= 0) return null; // prevent divide by zero

  const discount = ((P - SP) / P) * 100;

  return (
    <span>
      {discount > 0 ? `${discount.toFixed(0)}% OFF` : "No Discount"}
    </span>
  );
};

export default CalculateDiscount;

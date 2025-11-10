import React from "react";

const PricingCard = ({ pricing }) => {

  return (
    <div className="card w-96 bg-base-100 shadow-sm flex flex-col">
  <div className="card-body flex flex-col flex-1">
    <div className="flex justify-between">
      <h2 className="text-3xl font-bold">{pricing.name}</h2>
      <span className="text-xl">{pricing.price}</span>
    </div>

    <ul className="mt-6 flex flex-col gap-2 text-xs flex-1">
      {pricing.features.map((feature, i) => (
        <li key={i} className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-4 me-2 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>{feature}</span>
        </li>
      ))}
    </ul>

    <div className="mt-6">
      <button className="btn btn-primary btn-block">
        Subscribe
      </button>
    </div>
  </div>
</div>

  );
};

export default PricingCard;

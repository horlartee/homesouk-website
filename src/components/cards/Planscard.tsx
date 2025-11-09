"use client";
import { useState } from "react";
import { FaCheck } from "react-icons/fa6";

interface PlanscardProps {
  amount: number;
  name: string;
  description: string;
  features: [] | string | any;
  onClick?: () => void;
  subType?: string;
}

const Planscard: React.FC<PlanscardProps> = ({
  amount,
  name,
  description,
  onClick,
  subType,
  features,
}) => {
  return (
    <div className="planscard">
      <div className="planscard-body">
        <h6>
          {amount}
          <span>/month</span>
        </h6>
        <h5>{name}</h5>
        <p>{description}</p>
        <div className="planscard-features">
          {features &&
            features?.map((item: string, idx: number) => {
              return (
                <p key={idx}>
                  <span>
                    <FaCheck size={12} color="#024959" />
                  </span>
                  {item}
                </p>
              );
            })}
        </div>
        <div className="planscard-btn">
          <button onClick={onClick}>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Planscard;

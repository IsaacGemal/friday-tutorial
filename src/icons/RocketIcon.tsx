import React from "react";
import { IconProps } from "../types";

const RocketIcon: React.FC<IconProps> = ({ color = "currentColor", ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      {...props}
    >
      <path d="M12 2l3.5 7h4.5l-3.5 3.5L18 20l-6-3-6 3 1.5-7.5L4 9.5h4.5L12 2z"/>
      <circle cx="12" cy="8" r="1.5" fill="white"/>
      <path d="M8 15l2 2-1 3-2-2 1-3z" fill={color}/>
      <path d="M16 15l-2 2 1 3 2-2-1-3z" fill={color}/>
    </svg>
  );
};

export default RocketIcon;

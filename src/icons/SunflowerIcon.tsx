import React from "react";
import { IconProps } from "../types";

const SunflowerIcon: React.FC<IconProps> = ({ color = "currentColor", ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      {...props}
    >
      <path d="M12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm0 9a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" />
      <path d="M12 2L9.5 6 12 5l2.5 1L12 2zM6 5.5L3.5 9H7l1-2.5L6 5.5zM5.5 15l-2 3.5L7 17l-.5-2.5-1 .5zM15 18l2.5 3.5.5-4-2-1 -1 1.5zM18 9h3.5L18 5.5 17 8l1 1zM12.5 22l2-4h-1l-1.5 1-1.5-1h-1l2 4h1zM2 12l4-1-1.5-1h-3l.5 2zM18 12l4 1 .5-2h-3l-1.5 1z" />
    </svg>
  );
};

export default SunflowerIcon;

import React from "react";
import { CustomButtonProps } from "@/types";

const CustomButtons = ({title,containerStyles,handleClick, btnType,children} : CustomButtonProps) => {
  return (
      <button
        disabled={false}
        type={ btnType || "button"}
        className={`flex justify-center items-center ${containerStyles}`}
        onClick={handleClick}
      >
        <span className={`flex-1`}>{title}</span>
        {children && <span>{children}</span>}
      </button>
  );
};

export default CustomButtons;

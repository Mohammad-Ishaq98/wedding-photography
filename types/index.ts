import { MouseEventHandler, ReactNode } from "react";

export type NavBarProps = {
  className?: string;
};

export interface CustomButtonProps {
  title: string;
  containerStyles?: string;
  handleClick?: MouseEventHandler<HTMLButtonElement>;
  btnType? : "button" | "submit", 
  children : ReactNode
}

export interface CheckListItemProps {
  text: string;
  breakAfter?: string;
  breakAt?: "lg" | "xl";
}



export type BreakPoint = "lg" | "xl";

export interface ChecklistItem {
  text: string;
  breakAfter?: string;
  breakAt?: BreakPoint;
}

export type Slide = {
  img: string;
  text: string;
  author: string;
};


export interface BackgroundComProps {
  bgColor?: string;          // e.g. "#EDEDFE"
  bgImage?: string;          // full URL or public path
  bgGradient?: string;
  className?: string;        // page-level layout control
}

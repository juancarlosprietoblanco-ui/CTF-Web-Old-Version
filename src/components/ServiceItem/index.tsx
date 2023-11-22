import React, { ReactNode, useState } from "react";
import {
  ImgService,
  ServiceFristSlide,
  ServiceItemCard,
  ServiceItemText,
  ServiceItemTitle,
  ServiceSecondSlide,
} from "./style";

interface ServiceItemProps {
  title: string;
  description: string;
  imageUrl: ReactNode;
}

export const ServiceItem = (props: ServiceItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <ServiceItemCard
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ServiceFristSlide isHovered={isHovered}>
        <ImgService> {props.imageUrl} </ImgService>
        <ServiceItemTitle>{props.title}</ServiceItemTitle>
      </ServiceFristSlide>
      <ServiceSecondSlide
        isHovered={isHovered}
        className={isHovered ? "active" : ""}
      >
        <ServiceItemText>{props.description}</ServiceItemText>
      </ServiceSecondSlide>
    </ServiceItemCard>
  );
};

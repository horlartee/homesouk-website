"use client";
import { useState } from "react";
import { Location } from "iconsax-react";
import { IoIosBed } from "react-icons/io";
import { BathTub } from "../../../public";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface HomecardProps {
  image: string | StaticImageData;
  title: string;
  price?: string;
  location: string;
  bedRooms: string;
  bathRooms: string;
  isFavourite: boolean;
  isReadytoMove: boolean;
  linkUrl?: string | any;
}

const Homecard: React.FC<HomecardProps> = ({
  image,
  title,
  price,
  location,
  bedRooms,
  bathRooms,
  isFavourite,
  isReadytoMove,
  linkUrl,
}) => {
  return (
    <Link href={linkUrl}>
      <div className="homecard__container">
        <div className="homecard__image">
          <Image src={image} alt="home image" objectFit="contain" />
          {isReadytoMove && (
            <div className="homecard__image-badge">
              <p>Ready to move</p>
            </div>
          )}
          <div className="home__card-pricetag">
            <p>₦{price}</p>
          </div>
        </div>
        <div className="homecard__body">
          <h2>{title}</h2>
          <div className="homecard__location">
            <Location size="16" />
            <p>{location}</p>
          </div>
          <div className="homecard__features">
            <div className="homecard__feature-item">
              <IoIosBed size="16" />
              <p>{bedRooms}</p>
            </div>
            <div className="homecard__feature-item">
              <Image src={BathTub} alt="bath tub" />
              <p>{bathRooms}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Homecard;

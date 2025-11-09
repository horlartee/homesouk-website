/* eslint-disable react/jsx-key */
"use client";
import Image from "next/image";
import AppLayout from "@/layout/AppLayout";
import { useSnapCarousel } from "react-snap-carousel";
import {
  BuyHomeIcon,
  RentHomeIcon,
  ListHomeIcon,
  PayIcon,
  BuyHero,
  BackgroundPatterns,
  Picture360,
  Homesix,
  VideoInsight,
  VirtualTour,
  LocalInsight,
  Effortless,
  LivingSpace,
  Sliderone,
  Slidertwo,
  Sliderthree,
  Sliderfour,
} from "../../../public";
import SelectInput from "@/components/input/SelectInput";
import { Location, ArrowLeft, ArrowRight } from "iconsax-react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import Homecard from "@/components/cards/Homecard";
import Partners from "@/components/partners/Partners";

export default function Buy() {
  const { scrollRef, next, prev } = useSnapCarousel();
  const postsArray = [
    {
      image: BuyHomeIcon,
      title: "Buy a Home",
      post: "Our properties are located at prime areas where by there won’t be problem with transportation",
      url: "/",
    },
    {
      image: ListHomeIcon,
      title: "List Your Home",
      post: "Our properties are located at prime areas where by there won’t be problem with transportation",
      url: "/",
    },
    {
      image: RentHomeIcon,
      title: "Rent Your Home",
      post: "Our properties are located at prime areas where by there won’t be problem with transportation",
      url: "/",
    },
    {
      image: PayIcon,
      title: "Choose plan",
      post: "Our properties are located at prime areas where by there won’t be problem with transportation",
      url: "/",
    },
    {
      image: PayIcon,
      title: "Make payment",
      post: "Our properties are located at prime areas where by there won’t be problem with transportation",
      url: "/",
    },
  ];

  const statesArray = [
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "FCT - Abuja",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nasarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara",
  ];

  const bedroomsArray = [
    "1 Bedroom",
    "2 Bedrooms",
    "3 Bedrooms",
    "4 Bedrooms",
    "5 Bedrooms",
    "6 Bedrooms",
    "7 Bedrooms",
    "8 Bedrooms",
    "9 Bedrooms",
    "10 Bedrooms",
  ];

  const priceRangeArray = [
    "₦ 0 - ₦ 100,000",
    "₦ 100,000 - ₦ 200,000",
    "₦ 200,000 - ₦ 300,000",
    "₦ 300,000 - ₦ 400,000",
    "₦ 400,000 - ₦ 500,000",
    "₦ 500,000 - ₦ 600,000",
    "₦ 600,000 - ₦ 700,000",
    "₦ 700,000 - ₦ 800,000",
    "₦ 800,000 - ₦ 900,000",
    "₦ 900,000 - ₦ 1,000,000",
    "₦ 1,000,000 - ₦ 1,100,000",
    "₦ 1,100,000 - ₦ 1,200,000",
  ];

  const qualitiesArray = [
    {
      title: "Video Insight",
      content:
        "Gain a true understanding of your future home with videos showcasing both finished and pre-finished stages. No surprises—just transparency.",
      image: VideoInsight,
    },
    {
      title: "Virtual Tours",
      content:
        "Gain a true understanding of your future home with videos showcasing both finished and pre-finished stages. No surprises—just transparency.",
      image: VirtualTour,
    },
    {
      title: "Local Insights",
      content:
        "Gain a true understanding of your future home with videos showcasing both finished and pre-finished stages. No surprises—just transparency.",
      image: LocalInsight,
    },
    {
      title: "Effortless Search",
      content:
        "Gain a true understanding of your future home with videos showcasing both finished and pre-finished stages. No surprises—just transparency.",
      image: Effortless,
    },
  ];

  const imageArray = [
    <div
      style={{
        backgroundImage: `url(${Sliderone.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    >
      <div className="slider--content-body">
        <div className="slider--content-header">
          <div className="slider-offer">
            <p>Hot offer</p>
          </div>
        </div>
        <div className="slider--content-footer">
          <p>
            <Location size={24} />
            Ikeja, Lagos
          </p>
          <p>
            <Icon icon="ph:arrows-out-bold" width={24} />
            1200
          </p>
        </div>
      </div>
    </div>,
    <div
      style={{
        backgroundImage: `url(${Slidertwo.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    >
      {" "}
      <div className="slider--content-body">
        <div className="slider--content-header">
          <div className="slider-offer">
            <p>Hot offer</p>
          </div>
        </div>
        <div className="slider--content-footer">
          <p>
            <Location size={24} />
            Ikeja, Lagos
          </p>
          <p>
            <Icon icon="ph:arrows-out-bold" width={24} />
            1200
          </p>
        </div>
      </div>
    </div>,
    <div
      style={{
        backgroundImage: `url(${Sliderthree.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    ></div>,
    <div
      style={{
        backgroundImage: `url(${Sliderfour.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    ></div>,
    <div
      style={{
        backgroundImage: `url(${Slidertwo.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    ></div>,
    <div
      style={{
        backgroundImage: `url(${Sliderone.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    >
      {" "}
      <div className="slider--content-body">
        <div className="slider--content-header">
          <div className="slider-offer">
            <p>Hot offer</p>
          </div>
        </div>
        <div className="slider--content-footer">
          <p>
            <Location size={24} />
            Ikeja, Lagos
          </p>
          <p>
            <Icon icon="ph:arrows-out-bold" width={24} />
            1200
          </p>
        </div>
      </div>
    </div>,
    <div
      style={{
        backgroundImage: `url(${Sliderthree.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    >
      {" "}
      <div className="slider--content-body">
        <div className="slider--content-header">
          <div className="slider-offer">
            <p>Hot offer</p>
          </div>
        </div>
        <div className="slider--content-footer">
          <p>
            <Location size={24} />
            Ikeja, Lagos
          </p>
          <p>
            <Icon icon="ph:arrows-out-bold" width={24} />
            1200
          </p>
        </div>
      </div>
    </div>,
    <div
      style={{
        backgroundImage: `url(${Sliderthree.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    ></div>,
    <div
      style={{
        backgroundImage: `url(${Sliderone.src})`,
        backgroundSize: "cover",
        width: "100%",
        minWidth: "357px",
        backgroundRepeat: "no-repeat",
        minHeight: "381px",
        height: "100%",
        objectPosition: "center",
        backgroundPosition: "center",
      }}
    ></div>,
  ];

  return (
    <AppLayout>
      <div className="App-buy__homepage">
        <div
          className="App-buy__homepage--hero"
          style={{
            backgroundImage: `url(${BuyHero.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "760px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="App-buy__hero-body">
            <h1>Your one stop shop for your dream home</h1>
            <p>Where Every Detail Aligns with Your Dreams, Exclusively.</p>
            <div className="App-buy-btns mt-[1em]">
              <Link href="/rent">
                <button className="App-buy-btns__rent">Rent</button>
              </Link>
              <Link href="/buy">
                <button className="App-buy-btns__buy">Buy</button>
              </Link>
            </div>
            <div className="App-buy__hero--filter-container mt-[50px]">
              <div className="App-buy__hero--filter-body">
                <SelectInput
                  options={[
                    ...statesArray.map((state) => ({
                      label: state,
                      value: state,
                    })),
                  ]}
                  placeholder={
                    <label>
                      <Location size={16} />
                      Location
                    </label>
                  }
                />
                <SelectInput
                  options={[
                    ...bedroomsArray.map((bedroom) => ({
                      label: bedroom,
                      value: bedroom,
                    })),
                  ]}
                  placeholder={
                    <label>
                      <Icon icon="ic:outline-king-bed" width={16} />
                      Bedroom
                    </label>
                  }
                />
                <SelectInput
                  options={[
                    ...priceRangeArray.map((price) => ({
                      label: price,
                      value: price,
                    })),
                  ]}
                  placeholder={
                    <label>
                      <Icon icon="iconoir:bathroom" width={16} />
                      Price Range
                    </label>
                  }
                />
                <button>Search</button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="App-buy__experience"
          style={{
            backgroundImage: `url(${BackgroundPatterns.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "460px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="App-buy__experience-content App__container">
            <h1>Experience Immerse 360-degree house tour</h1>
            <p>
              Allowing you to explore every nook and cranny of your potential
              new home, all from the comfort of your own space.
            </p>
            <Image src={Picture360} alt="360" />
          </div>
        </div>
        <div className="App-buy__explore">
          <div className="App__container App-buy-homes">
            <div className="App-buy__explore-header">
              <h1>Explore to Uncover Hidden Treasures</h1>
              <p>Find your dream Home now!</p>
            </div>
            <div className="App-buy__explore-cards">
              <Homecard
                image={Homesix}
                title="Luxurious Home"
                price="9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                isReadytoMove={true}
                linkUrl="/home/details/8"
              />
              <Homecard
                image={Homesix}
                title="Luxurious Home"
                price="9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                isReadytoMove={true}
                linkUrl="/home/details/8"
              />
              <Homecard
                image={Homesix}
                title="Luxurious Home"
                price="9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                isReadytoMove={true}
                linkUrl="/home/details/8"
              />
              <Homecard
                image={Homesix}
                title="Luxurious Home"
                price="9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                isReadytoMove={true}
                linkUrl="/home/details/8"
              />
            </div>
            <div className="App-buy__explore-btn">
              <Link href="#">
                <button>
                  Explore More <Icon icon="fa6-solid:arrow-right" width={18} />
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="App-buy__partners mt-10">
          <Partners />
        </div>
        <div className="App-buy--qualities pt-6">
          <div className="App-buy-qualities__header">
            <h1>Our Unique Qualities</h1>
            <p>
              At Home Souk: EASY Rent for hassle-free rentals. Secure your next
              rental directly through EASY SALE, no agent needed!
            </p>
          </div>
          <div className="App-buy-qualities__body App__container mt-12">
            {qualitiesArray.map((quality, index) => (
              <div key={index} className="App-buy-qualities__card">
                <div className="App-buy-qualities__card--image">
                  <Image src={quality.image} alt={quality.title} />
                </div>
                <div className="App-buy-qualities__card--body">
                  <h1>{quality.title}</h1>
                  <p>{quality.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="App-buy-explorehomes mt-12">
          <div className="App-buy-explorehomes-header">
            <h1>Explore Homes By location</h1>
            <p>Your dream home, one click away!</p>
          </div>
          <div className="App-buy-explorehomes__carousel mt-10">
            {
              <>
                <div
                  className="explore__carousel"
                  ref={scrollRef}
                  style={{
                    display: "flex",
                    gap: "1em",
                    overflow: "auto",
                    scrollSnapType: "x mandatory",
                  }}
                >
                  {imageArray.map((image, index) => (
                    <div key={index} className="explore__carousel--card">
                      {image}
                    </div>
                  ))}
                </div>
                <div className="explore__carousel-btn">
                  <button onClick={() => prev()}>
                    <ArrowLeft color="#fff" width={24} />
                  </button>
                  <button onClick={() => next()}>
                    <ArrowRight color="#fff" width={24} />
                  </button>
                </div>
              </>
            }
          </div>
        </div>
        <div
          className="App-buy-livingspace mt-12"
          style={{
            backgroundImage: `url(${LivingSpace.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "381px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="livingspace__body">
            <h1>Find Your Ideal Living Space!</h1>
            <p>Your one stop shop for your dream home</p>
            <Link href="/">Contact Us</Link>
          </div>
        </div>
        <div className="mt-10">
          <Partners />
        </div>
      </div>
    </AppLayout>
  );
}

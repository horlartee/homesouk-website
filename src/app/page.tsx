"use client";
import Image from "next/image";
import AppLayout from "@/layout/AppLayout";
import {
  HouseBackground,
  BackgroundPatterns,
  Homesix,
  BuyHomeIcon,
  RentHomeIcon,
  ListHomeIcon,
  PayIcon,
  Smartfinder,
  Zoomerr,
  Shells,
  Waves,
  ArtVenue,
  AboutImage,
  Smallstroke,
  Largestroke,
  Keyicon,
  Renthomepattern,
  BuyHomepattern,
} from "../../public";
import SelectInput from "@/components/input/SelectInput";
import { Location } from "iconsax-react";
import { Icon } from "@iconify/react";
import Homecard from "@/components/cards/Homecard";
import Link from "next/link";
import Planscard from "@/components/cards/Planscard";

export default function Home() {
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

  return (
    <AppLayout>
      <div className="App__homepage">
        <div
          className="App__homepage--hero"
          style={{
            backgroundImage: `url(${HouseBackground.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "760px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="App__hero-body">
            <h1>Keys to Your Dream Home</h1>
            <p>Where dreams become cherished moments.</p>
            <div className="App__hero--filter-container mt-[50px]">
              <div className="App__hero--filter-body">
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
          className="App__homepage-experience pt-[5rem]"
          style={{
            backgroundImage: `url(${BackgroundPatterns.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            height: "100%",
          }}
        >
          <div className="App-experience__body App__container">
            <div className="App-experience__header">
              <div className="renthome__pattern">
                <Image
                  src={Renthomepattern}
                  alt="rent home pattern"
                  objectFit="contain"
                />
              </div>
              <h2>Creating Extraordinary Experience</h2>
              <p>
                Where homes are crafted into tailored experiences, ensuring
                extraordinary comfort in every space.
              </p>
              <div className="buyhome__pattern">
                <Image
                  src={BuyHomepattern}
                  alt="buy home pattern"
                  objectFit="contain"
                />
              </div>
            </div>
            <div className="App-experience__card-items mt-[2rem]">
              <Homecard
                image={Homesix}
                title="Luxurious Home"
                price="9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                isReadytoMove={true}
                linkUrl="/property/1"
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
                linkUrl="/property/1"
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
                linkUrl="/property/1"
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
                linkUrl="/property/1"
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
                linkUrl="/property/1"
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
                linkUrl="/property/1"
              />
            </div>
            <div className="App-experience-explore">
              <button>
                Explore More <Icon icon="fa6-solid:arrow-right" width={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="App__homepage__blog mt-8">
          <div className="App__homepage__blog-header">
            <h2>Turning Homes into Cherished Tales</h2>
            <p>Buy, Sell, Rent, Lease with Ease!</p>
          </div>
          <div className="App__homepage__blog-body">
            {postsArray.map((post, index) => (
              <div className="App__homepage__blog-item" key={index}>
                <div className="App__homepage__blog-item-image">
                  <Image src={post.image} alt="blog image" />
                </div>
                <div className="App__homepage__blog-item-body">
                  <h2>{post.title}</h2>
                  <p>{post.post}</p>
                  <Link href="/">Read more</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="App__homepage__sponsors pt-12 App__container">
          <Image src={Smartfinder} alt="smartfinder" />
          <Image src={Zoomerr} alt="zoomerr" />
          <Image src={Shells} alt="shells" />
          <Image src={Waves} alt="waves" />
          <Image src={ArtVenue} alt="artvenue" />
        </div>
        <div className="App__homepage--about">
          <div className="App__about__container">
            <div className="App__container App__about">
              <Image src={AboutImage} alt="about image" />
              <div className="App__about--contents">
                <div className="App__about--contents-header">
                  <div className="about__stroke">
                    <Image src={Smallstroke} alt="small stroke" />
                  </div>
                  <h2>
                    About Us
                    <span>
                      <Image src={Keyicon} alt="key icon" />
                    </span>
                  </h2>
                  <div className="about__stroke">
                    <Image src={Largestroke} alt="large stroke" />
                  </div>
                </div>
                <p>
                  At Home Souk, our properties enjoy the global renown and
                  prestige that comes with our brand, opening doors to a select
                  international clientele. Our acclaimed website, now available
                  in 14 languages and dialects, welcomes more visitors than any
                  other luxury real estate platform. Our strategic partnerships
                  with top-tier media outlets drive traffic to our site and
                  create unparalleled exposure for our listings. now available
                  in 14 languages and dialects, welcomes more visitors than any
                  other luxury real estate platform. Our strategic partnerships
                  with top-tier media outlets drive traffic to our site and
                  create unparalleled exposure for our listings.
                </p>
                <Link href="/">
                  Know more <Icon icon="fa6-solid:arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="App__homepage__sponsors pt-12 App__container">
          <Image src={Smartfinder} alt="smartfinder" />
          <Image src={Zoomerr} alt="zoomerr" />
          <Image src={Shells} alt="shells" />
          <Image src={Waves} alt="waves" />
          <Image src={ArtVenue} alt="artvenue" />
        </div>
        <div
          className="App__homepage__pricings pt-[4rem]"
          style={{
            backgroundImage: `url(${BackgroundPatterns.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            height: "100%",
          }}
        >
          <div className="App__homepage__pricing--items App__container">
            <div className="App__homepage__pricing-header">
              <h1>Flexible plans tailored to your needs.</h1>
              <p>
                Get started today and showcase your property the way it
                deserves.
              </p>
            </div>
            <div className="App__homepage__pricing-body mt-[4rem]">
              <div className="App__homepage__pricings-items">
                <Planscard
                  amount={20}
                  name="Gold Plan"
                  description="Start your listing journey with essential features absolutely"
                  features={[
                    "All limited links",
                    "Own analytics platform",
                    "Chat support",
                    "Optimize hashtags",
                    "Street information (Coming soon)",
                    "Unlimited users",
                  ]}
                  subType="gold"
                />
                <Planscard
                  amount={100}
                  name="Gold Plan"
                  description="Boost your visibility with priority placement and advanced customization option"
                  features={[
                    "All limited links",
                    "Own analytics platform",
                    "Chat support",
                    "Optimize hashtags",
                    "Street information (Coming soon)",
                    "Unlimited users",
                  ]}
                  subType="gold"
                />
                <Planscard
                  amount={100}
                  name="Gold Plan"
                  description="Boost your visibility with priority placement and advanced customization option"
                  features={[
                    "All limited links",
                    "Own analytics platform",
                    "Chat support",
                    "Optimize hashtags",
                    "Street information (Coming soon)",
                    "Unlimited users",
                  ]}
                  subType="gold"
                />
                <Planscard
                  amount={100}
                  name="Gold Plan"
                  description="Boost your visibility with priority placement and advanced customization option"
                  features={[
                    "All limited links",
                    "Own analytics platform",
                    "Chat support",
                    "Optimize hashtags",
                    "Street information (Coming soon)",
                    "Unlimited users",
                  ]}
                  subType="gold"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

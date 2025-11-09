/* eslint-disable react/no-unescaped-entities */
"use client";
import Image from "next/image";
import AppLayout from "@/layout/AppLayout";
import Link from "next/link";
import {
  SellHero,
  Featuredone,
  Featuredtwo,
  Featuredthree,
  Featuredfour,
  Realtor,
  Manager,
  Picture360,
  BackgroundPatterns,
  Customerone,
  Customertwo,
  Customerthree,
} from "../../../public";
import Partners from "@/components/partners/Partners";

const featuredArray = [
  {
    title: "Luxurious Home",
    image: Featuredone,
    description: "Home pricing",
  },
  {
    title: "Luxurious Home",
    image: Featuredtwo,
    description: "How to sell Your home fast",
  },
  {
    title: "Luxurious Home",
    image: Featuredthree,
    description: "Home Valuation tools",
  },
  {
    title: "Luxurious Home",
    image: Featuredfour,
    description: "Home Document Management",
  },
];

const customersFeedback = [
  {
    name: "Mrs. Adelodun Mike",
    role: "C.E.O Lodun’s Bakery, Lagos. Ng.",
    image: Customerone,
    title: "It proved to be exactly what we wanted",
    content:
      "We wish to Express our gratitude for your hard work at home souk in helping us finds our most treasured Home effortlessly. which proved to be exactly what we wanted. ",
  },
  {
    name: "Mr. John Ties",
    role: "Airtel,. Ng.",
    image: Customertwo,
    title: "It proved to be exactly what we wanted",
    content:
      "We wish to Express our gratitude for your hard work at home souk in helping us finds our most treasured Home effortlessly. which proved to be exactly what we wanted. ",
  },
  {
    name: "Mr. Ben Ten",
    role: "Airtel,. Ng.",
    image: Customerthree,
    title: "It proved to be exactly what we wanted",
    content:
      "We wish to Express our gratitude for your hard work at home souk in helping us finds our most treasured Home effortlessly. which proved to be exactly what we wanted. ",
  },
];

const Sell = () => {
  return (
    <AppLayout>
      <div className="App__sell">
        <div
          className="App__sell--hero"
          style={{
            backgroundImage: `url(${SellHero.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "822px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="App__sell-hero-body">
            <h1>Giving you keys to your dream Home</h1>
            <p>Unlocking dreams One home at a time</p>
            <div className="sell__listing-btn">
              <Link href="/">List your home</Link>
            </div>
          </div>
        </div>
        <div className="App__sell--easysell App__container pt-[3rem]">
          <div className="App__sell--header">
            <h1>Easy Sale makes life Easy</h1>
            <p>
              Selling your home is a significant decision, and where you choose
              to sell matters. That's why Home Souk is the ideal platform for
              your best selling experience.
            </p>
          </div>
          <div className="App__sell--body mt-[50px]">
            {featuredArray.map((item, index) => (
              <div className="App__sell--body-item" key={index}>
                <div className="App__sell--body-item-image">
                  <Image src={item.image} alt={item.title} />
                </div>
                <div className="App__sell--body-item-text">
                  <h1>{item.title}</h1>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="App__sell-layout mt-[2rem]">
          <div className="App__sell-layout-body App__container">
            <div className="App__sellbody-item sellitem-one">
              <Image src={Realtor} alt="realtor" />
              <div className="App__sellbody-item-text">
                <h2>Be Where the World is Searching</h2>
                <p>
                  At Home Souk, our properties enjoy the global renown and
                  prestige that comes with our brand, opening doors to a select
                  international clientele. Our acclaimed website, now available
                  in 14 languages and dialects, welcomes more visitors than any
                  other luxury real estate platform. Our strategic partnerships
                  with top-tier media outlets drive traffic to our site and
                  create unparalleled exposure for our listings.
                </p>
                <Link href="/">
                  <button>List Your Home</button>
                </Link>
              </div>
            </div>
            <div className="App__sellbody-item sellitem-two">
              <div className="App__sellbody-item-text">
                <h2>Be Where the World is Searching</h2>
                <p>
                  At Home Souk, our properties enjoy the global renown and
                  prestige that comes with our brand, opening doors to a select
                  international clientele. Our acclaimed website, now available
                  in 14 languages and dialects, welcomes more visitors than any
                  other luxury real estate platform. Our strategic partnerships
                  with top-tier media outlets drive traffic to our site and
                  create unparalleled exposure for our listings.
                </p>
                <Link href="/">
                  <button>List Your Home</button>
                </Link>
              </div>
              <Image src={Manager} alt="manager" />
            </div>
          </div>
        </div>
        <div className="App__container App__sell-experience--container">
          <div className="App__sell-experience mt-[4rem]">
            <div
              className="App__sell-experience-header"
              style={{
                display: "grid",
                placeItems: "center",
                gap: "1rem",
              }}
            >
              <h1>Experience Immerse 360-degree house tour</h1>
              <p>
                Allowing you as a home seller to provide your potential buyers
                with the opportunity to explore every corner of your property
                from the comfort of their own space. Here's how it works
              </p>
            </div>
            <Image src={Picture360} alt="360" />
          </div>
        </div>
        <div className="App__sell-partners mt-[10rem]">
          <Partners />
        </div>
        <div
          className="App__sell-customers-feedback pt-[3rem]"
          style={{
            backgroundImage: `url(${BackgroundPatterns.src})`,
            backgroundSize: "cover",
            width: "100%",
            backgroundRepeat: "no-repeat",
            minHeight: "600px",
            height: "100%",
            objectPosition: "center",
            backgroundPosition: "center",
          }}
        >
          <div className="App__container App__sell-customers-body">
            <div className="App__sell-customers-header">
              <h1>Customers Feedback</h1>
              <p>What people say About Us?</p>
            </div>
            <div className="App__sell-customers--item">
              {customersFeedback.map((item, index) => (
                <div className="App__sell-customers--item-card" key={index}>
                  <div className="App__sell-customers--item-body">
                    <h2>{item.title}</h2>
                    <p>{item.content}</p>
                  </div>
                  <div className="App__sell-customers--item-footer">
                    <Image src={item.image} alt={item.name} />
                    <div className="App__sell-customer-role">
                      <h1>{item.name}</h1>
                      <p>{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Sell;

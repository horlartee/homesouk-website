"use client";
import Image from "next/image";
import { OfficialLogo } from "../../../public";
import Link from "next/link";
import { Youtube, Instagram } from "iconsax-react";
import { Icon } from "@iconify/react";

const footerLinks = [
  {
    title: "BUYERS",
    links: [
      {
        title: "Pricing",
        url: "#",
      },
      {
        title: "Overview",
        url: "#",
      },
      {
        title: "Renting",
        url: "#",
      },
      {
        title: "Accessibility",
        url: "#",
      },
    ],
  },
  {
    title: "SELLERS",
    links: [
      {
        title: "Home owners",
        url: "#",
      },
      {
        title: "Developers",
        url: "#",
      },
      {
        title: "Home Swap",
        url: "#",
      },
      {
        title: "Listing",
        url: "#",
      },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      {
        title: "Help Center",
        url: "#",
      },
      {
        title: "Blog",
        url: "#",
      },
      {
        title: "Mortgage",
        url: "#",
      },
    ],
  },
  {
    title: "COMPANY",
    links: [
      {
        title: "About",
        url: "#",
      },
      {
        title: "Press",
        url: "#",
      },
      {
        title: "Locations",
        url: "#",
      },
      {
        title: "FAQs",
        url: "#",
      },
    ],
  },
];

const Footer = () => {
  return (
    <div className="App__footer">
      <div className="App__footer--container App__container">
        <Link href="/" className="official-logo-mobile">
          <Image src={OfficialLogo} alt="Official Logo" />
        </Link>
        <div className="App__footer--container-links">
          <Link href="/" className="official-logo">
            <Image src={OfficialLogo} alt="Official Logo" />
          </Link>
          {footerLinks.map((footerLink, index) => (
            <div className="App__footer--container-links-section" key={index}>
              <h4>{footerLink.title}</h4>
              <div className="footer-links">
                {footerLink.links.map((link, index) => (
                  <Link href={link.url} key={index}>
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <hr className="my-4" />
        <div className="footer__copy mt-[30px]">
          <div className="footer__copy-text">
            <p>
              {new Date().getFullYear()} &copy; Homesouk, Inc. All rights
              reserved.
            </p>
          </div>
          <div className="footer__copy-links">
            <div className="footer__copy-links-items">
              <Link href="#">Terms</Link>
              <Link href="#">Privacy</Link>
              <Link href="#">Contact</Link>
            </div>
            <div className="footer__copy-socials">
              <Link href="#">
                <Youtube variant="Bold" color="#fff" size={24} />
              </Link>
              <Link href="#">
                <Icon icon="ri:facebook-fill" color="#fff" width={24} />
              </Link>
              <Link href="#">
                <Icon icon="mdi:twitter" color="#fff" width={24} />
              </Link>
              <Link href="#">
                <Instagram color="#fff" size={24} />
              </Link>
              <Link href="#">
                <Icon icon="basil:linkedin-solid" color="#fff" width={24} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

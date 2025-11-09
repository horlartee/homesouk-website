"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Homesouklogo } from "../../../public";
import { usePathname } from "next/navigation";
import { HambergerMenu, CloseCircle } from "iconsax-react";

const Mobilenaviagtion = () => {
  const [showmenu, setshowmenu] = useState(false);
  const pathname = usePathname();
  const navlinks: { name: string; link: string }[] = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Sell",
      link: "/sell",
    },
    {
      name: "Buy",
      link: "/buy",
    },
    {
      name: "Contact",
      link: "/contact",
    },
  ];
  return (
    <div className="App__mobilenavigation">
      <div className="App__mobilenavigation--container App__container">
        <div className="App__mobile-menu">
          <Link href="/">
            <Image src={Homesouklogo} alt="Homesouk" />
          </Link>
          {showmenu ? (
            <CloseCircle
              onClick={() => setshowmenu(false)}
              size={32}
              cursor="pointer"
            />
          ) : (
            <HambergerMenu
              onClick={() => setshowmenu(true)}
              size={32}
              cursor="pointer"
            />
          )}
        </div>
        <div
          className={`App__mobile-menu--links ${
            showmenu
              ? /* use tail wind to show nav in full height covering the entire screen */
                "App__mobile-menu--links--show h-screen w-full bg-white z-100"
              : "App__mobile-menu--links--hide"
          }`}
        >
          <div className="App__mobilenavigation--items">
            <div className="App__mobilenavigation--links">
              {navlinks.map((link) => (
                <Link
                  href={link.link}
                  key={link.name}
                  className={`App__mobilenavigation--link ${
                    pathname === link.link ? "active" : "inactive"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="App__mobilenavigation--links">
              <Link href="/login">Login</Link>
              <Link href="/register" className="mobilenav-signup">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mobilenaviagtion;

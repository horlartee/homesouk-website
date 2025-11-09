"use client";
import Link from "next/link";
import Image from "next/image";
import { Homesouklogo } from "../../../public";
import { usePathname } from "next/navigation";

const Topnavigation = () => {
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
    <div className="App__topnavigation">
      <div className="App__topnavigation--container App__container">
        <div className="App__topnavigation--items">
          <Link href="/">
            <Image src={Homesouklogo} alt="Homesouk" width={172} />
          </Link>
          <div className="App__topnavigation--links">
            {navlinks.map((link) => (
              <Link
                href={link.link}
                key={link.name}
                className={`App__topnavigation--link ${
                  pathname === link.link ? "active" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="App__topnavigation--right-items">
          <Link href="/login">Login</Link>
          <Link href="/register" className="topnav-signup">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Topnavigation;

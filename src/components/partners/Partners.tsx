import { Smartfinder, Zoomerr, Shells, Waves, ArtVenue } from "../../../public";
import Image from "next/image";

const Partners = () => {
  return (
    <div className="App__homepage__sponsors mt-12 App__container">
      <Image src={Smartfinder} alt="smartfinder" />
      <Image src={Zoomerr} alt="zoomerr" />
      <Image src={Shells} alt="shells" />
      <Image src={Waves} alt="waves" />
      <Image src={ArtVenue} alt="artvenue" />
    </div>
  );
};

export default Partners;

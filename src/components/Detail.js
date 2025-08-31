import { useContext } from "react";
import { HoroscopeContext } from "../context/HoroscopeContext";

const Detail = () => {
  const { sign, setCurrentSign } = useContext(HoroscopeContext);

  return (
    <div className="details">
      <img src={sign.backgroundImg} alt="" />
      <h2>{sign.name}</h2>
      <h4>Element: {sign.element}</h4>
      <h4>Traits: {sign.traits}</h4>
    </div>
  );
};

export default Detail;

// {backgroundImg: "https://www.horoscope.com/images-U…}
// name
// :
// "Scorpio"
// date
// :
// "Oct 23 - Nov 21"
// element
// :
// "Water"
// traits
// :
// "Seductive, Passionate, Independent"
// backgroundImg
// :
// "https://www.horoscope.com/images-US/signs/profile-scorpio.png"
// match
// :
// "Cancer"

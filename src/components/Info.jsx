import { useContext } from "react";

import { AppContext } from "../App";

import arrowImg from "@/assets/arrow.svg";

const Info = ({ title, image, description }) => {
  const { setCartOpened } = useContext(AppContext);

  return (
    <div className="cartEmpty flex items-center justify-center flex-col">
      <img className="mb-5" width="120px" src={image} alt="Empty" />
      <h2>{title}</h2>
      <p className="opacity-[.6]">{description}</p>
      <button onClick={() => setCartOpened(false)} className="greenButton">
        <img src={arrowImg} alt="Arrow" />
        Go back
      </button>
    </div>
  );
};

export default Info;

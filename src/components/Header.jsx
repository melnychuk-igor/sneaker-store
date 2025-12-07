import { useContext } from "react";
import { Link } from "react-router-dom";

// import "macro-css";

import logoImg from "@/assets/logo.png";
import heartImg from "@/assets/heart.svg";
import cartImg from "@/assets/cart.svg";
import userImg from "@/assets/user.svg";

import { AppContext } from "../App";

function Header({ onClickCart }) {
  const { cartItems } = useContext(AppContext);
  const totalPrice = cartItems.reduce((sum, obj) => obj.price + sum, 0);

  return (
    <header className="flex justify-between items-center p-10">
      <Link to="/" className="block">
        <div className="flex items-center gap-4">
          <img width={40} height={40} src={logoImg} alt="Logotype" />
          <div className="text-left">
            <h3 className="uppercase font-bold">React Sneakers</h3>
            <p className="opacity-50">The best sneakers store</p>
          </div>
        </div>
      </Link>
      <ul className="flex items-center gap-8">
        <li onClick={onClickCart} className="btn-drawer cursor-pointer flex items-center">
          <img className="mr-[10px]" width={18} height={18} src={cartImg} alt="Cart" />
          <span>{totalPrice}$</span>
        </li>
        <li className="cursor-pointer">
          <Link to="/favorites" className="btn-scale block">
            <img width={18} height={18} src={heartImg} alt="Favorites" />
          </Link>
        </li>
        <li>
          <Link to="/orders" className="btn-scale block">
            <img width={18} height={18} src={userImg} alt="User" />
          </Link>
        </li>
      </ul>
    </header>
  );
}

export default Header;

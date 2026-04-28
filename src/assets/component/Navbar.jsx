// import React from 'react';
import Coin from "../../img/Currency.png"

const Navbar = ({coin}) => {
    return (
       <div className="navbar bg-base-100 shadow-sm  container mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <button className="flex justify-between items-center gap-2 text-xl font-bold">
        <p>{coin} Coins</p>
      <img src={Coin} alt=""/>
    </button>
  </div>
</div>
    );
};

export default Navbar;
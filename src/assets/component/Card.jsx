// import React from 'react';
import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";

const Card = ({data,setCoin,coin,selectPlayer,setSelectPlayer}) => {
    const [isSelect,setIsSelect] = useState(false);
    // console.log(data)
    const handlePlayer = () =>{
        
        let newCoin =coin - data.price
        // console.log(newCoin)
        if(newCoin >= 0){
            setCoin(coin - data.price)
        }else{
            alert("Not enough coin to purchase this player")
            return ;
        }

        alert(`${data.playerName}`)
        setIsSelect(true); 

        setSelectPlayer([...selectPlayer,data])

    }
    // console.log(selectPlayer)

    return (
        <div className="card bg-base-100  shadow-sm">
    <figure>
        <img
        src={data.playerImage}
        alt="Shoes" />
    </figure>
    <div className="card-body">
        <h2 className="card-title"><FaUser />{data.playerName}</h2>
        <div className="flex justify-between gap-2 items-center">
            <div className="flex gap-2 items-center">
        <FaFlag />
            <p>{data.playerCountry}</p>
        </div>
        <button className="btn btn-ghost">{data.playerType}</button>
    </div>

        <div className="divider"></div>

    <h2 className="font-bold">Rating : {data.rating}</h2>
    <div className="flex justify-between  font-bold">
        <p>{data.battingStyle}</p>
        <p className="text-right">{data.bowlingStyle}</p>
    </div>

    
        <div className="card-actions justify-between">
            <p className="font-semibold">Price :$ {data.price}</p>

        <button className="btn" 
        onClick={handlePlayer}
        disabled={isSelect ? true : false}
        >
            {isSelect === true ? "Selected" : "Choose Player"}
            </button>
        </div>
    </div>
    </div>
    );
};

export default Card;
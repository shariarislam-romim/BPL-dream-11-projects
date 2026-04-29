// import React from 'react';

import { use, useState } from "react";
import Available from "./Available";
import Selected from "./Selected";

const Player = ({playerPromise,setCoin,coin}) => {
    // console.log(playerPromise);
    
    const playerData= use(playerPromise)
    // console.log(playerData);

    const [select,setSelect] = useState("available");
    // console.log(select,"selected Type")

    const [selectPlayer,setSelectPlayer]=useState([])
    return (
        <div className="container mx-auto my-15">
            {/* Players : {playerData.length} */}

    <div className="flex justify-between gap-4 items-center mb-3">
        {select === "available" 
        ? <h2 className="font-bold text-2xl">Available Players</h2> 
        : <h2 className="font-bold text-2xl">
            Selected Players
            ({selectPlayer.length}/{playerData.length})
            </h2>}
       

        <div className="">
            <button 
            onClick={()=>setSelect("available")}
            className={`btn ${select === "available" 
            ? "bg-[#E7FE29]" : "bg-white"}  rounded-r-none rounded-l-2xl`}>Available</button>
            <button
            onClick={()=>setSelect("selected")}
            className={`btn ${select === "selected" 
            ? "bg-[#E7FE29]" : "bg-white"} rounded-l-none rounded-r-2xl`}>
                Selected({selectPlayer.length})
                </button>
        </div>
    </div>

        {select === "available" ?
         <Available playerData={playerData} setCoin={setCoin} coin={coin} setSelectPlayer={setSelectPlayer} selectPlayer={selectPlayer}></Available> 
         : <Selected selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer} setCoin={setCoin} coin={coin}></Selected>}
    </div>
    );
};

export default Player;
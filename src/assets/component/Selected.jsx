// import React from 'react';

// import { useState } from "react";
import { MdDelete } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";

const Selected = ({selectPlayer,setSelectPlayer,setCoin,coin}) => {
    // console.log(selectPlayer," All Selected Players")

    const handleDelete =(selectOne)=>{
        // console.log(selectOne)

        const filterPlayer = selectPlayer.filter(one => one.playerName != selectOne.playerName)

        // console.log(filterPlayer,"Filter Players")
        setSelectPlayer(filterPlayer);
        setCoin(coin + selectOne.price)
    }
    
    return (
        <div>
            <div className="space-y-5">
                { selectPlayer.map((selectOne,index)=>{
                return <div key={index} className="flex items-center gap-6 justify-between p-3 rounded-2xl border">
                    <div className="flex items-center gap-5">
                        <img src={selectOne.playerImage} alt={selectOne.playerName} className="h-[75px] w-auto rounded-md"/>
                        <div>
                            <h2 className="flex items-center gap-2 font-semibold text-xl"><FaRegUser />{selectOne.playerName}</h2>
                            <p>{selectOne.playerType}</p>
                        </div>
                    </div>
                        <button className="btn text-red-500"><MdDelete onClick={()=>handleDelete(selectOne)}/></button>
                    </div>
                })
            }
            </div>
        </div>
    );
};

export default Selected;
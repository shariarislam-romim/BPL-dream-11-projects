// import React from 'react';

import Card from "./card";

const Available = ({playerData,setCoin,coin,selectPlayer,setSelectPlayer}) => {
    // console.log(playerData,'players');
    return (
       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
         {
            playerData.map((data,index) => {
            //   console.log(data,"player")
                return(
       <Card key={index} data={data} setCoin={setCoin} coin={coin} selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer}></Card>    
            )})}
        </div> 
    );
};

export default Available;
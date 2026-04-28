// import React from 'react';

import Card from "./card";

const Available = ({playerData,setCoin,coin}) => {
    // console.log(playerData,'players');
    return (
       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
         {
            playerData.map((data,index) => {
            //   console.log(data,"player")
                return(
       <Card key={index} data={data} setCoin={setCoin} coin={coin}></Card>    
            )})}
        </div> 
    );
};

export default Available;
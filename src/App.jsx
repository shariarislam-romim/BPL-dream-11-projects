
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './assets/component/Banner'
import Navbar from './assets/component/Navbar'
import Player from './assets/component/Player'

const fetchPlayer = async() =>{
  const res = await fetch("Data.json")
  return res.json();
}

function App() {
 
  const playerPromise = fetchPlayer();
  const [coin,setCoin] =useState(50000)

  return (
    <>

    <Navbar coin={coin}></Navbar>
    <Banner></Banner>
    <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
      <Player 
      playerPromise={playerPromise} 
      setCoin={setCoin}
      coin={coin}></Player>
    </Suspense>
    
    </>
  )
}

export default App

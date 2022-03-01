import React from 'react'
import Carousel from '../../component/carousel/home/carousel'; 
import Tabs from '../../component/Tabs/tabs';
import './index.css'

function Home() {
  return <div>
    <Carousel />
    <br />
    <pre>
      <h1>ABOUT COMPANY</h1>
    </pre>
    <Tabs />
    <br />
    <div id='div1'></div>
    <br />
    <br />
    <br />
    <br />
  </div>
}

export default Home
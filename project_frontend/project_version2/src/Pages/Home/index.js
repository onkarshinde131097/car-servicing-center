import React from 'react'
import Tabs from '../../component/Tabs/tabs';
import './index.css'
import Carousel from './../../component/carousel/home/carousel';

function Home() {
  return <div>
    <Carousel />
      <h1>ABOUT COMPANY</h1>
    <Tabs />
  </div>
}

export default Home
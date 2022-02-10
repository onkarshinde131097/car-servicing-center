import React from 'react'
import Carousel from '../../component/carousel/home/carousel'; 
import Tabs from '../../component/Tabs/tabs';

function Home() {
  return <div className="justify-content-md-center" id='first'>
    <Carousel />
    <br />
    <pre>
      <h1>ABOUT COMPANY</h1>
    </pre>
    <Tabs />
  </div>
}

export default Home
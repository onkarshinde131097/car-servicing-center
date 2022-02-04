import React from 'react'
import Carousel from '../../component/carousel/carousel'; 
import Accordion from '../../component/Accordion/homeAccordion/accordion';
import Tabs from '../../component/Tabs/tabs';

function Home() {
  return <div>
    <Carousel />
    <br />
      <pre>
        <h1># ARTICLES</h1>
      </pre>
    <Tabs />
  </div>
}

export default Home
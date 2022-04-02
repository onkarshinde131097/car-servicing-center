import React from 'react'
import { useEffect } from 'react';
import './index.css'
import { useNavigate } from 'react-router';
import WorkerNavbar from './../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import CustomerNavbar from './../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import AdminNavbar from './../../../component/Navbar/AdminNavbar/AdminNavbar';
import ServiceCard from './../../../component/cards/ServiceCard';
import SymbolMarquee from './../../../component/SymbolMarquee/SymbolMarquee';
import Carousel from './../../../component/carousel/home/carousel';
import Tabs from './../../../component/Tabs/tabs';

function Home() {
  const navigate = useNavigate()

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin') 
    }
  },[])

  return <div>
    { sessionStorage.getItem('role') ?
      <>
        { sessionStorage.getItem('role') == 'admin' ?
          <AdminNavbar />
          :
          <WorkerNavbar />
        }
      </>
      :
      <CustomerNavbar />
    }
    <Carousel />
      <h1>ABOUT COMPANY</h1>
    <Tabs />
    <h1 style={{textAlign:'center',marginTop:'10px',border:'1px solid black'}}>OUR GRAND CLIENTS</h1>
    <SymbolMarquee />
    <ServiceCard />
  </div>
}

export default Home
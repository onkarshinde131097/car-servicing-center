import React from 'react'
import { useEffect } from 'react';
import Tabs from '../../component/Tabs/tabs';
import './index.css'
import Carousel from './../../component/carousel/home/carousel';
import SymbolMarquee from './../../component/SymbolMarquee/SymbolMarquee';
import ServiceCard from '../../component/cards/ServiceCard';
import AdminNavbar from './../../component/Navbar/AdminNavbar/AdminNavbar';                                                                                                                                                                                                
import CustomerNavbar from './../../component/Navbar/CustomerNavbar/CustomerNavbar';
import WorkerNavbar from './../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { useNavigate } from 'react-router';

function Home() {
  const navigate = useNavigate()

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signup')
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
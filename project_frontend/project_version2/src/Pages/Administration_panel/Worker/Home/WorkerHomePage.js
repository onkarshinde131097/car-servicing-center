import React from 'react'
import axios from 'axios'
import SymbolMarquee from '../../../../component/SymbolMarquee/SymbolMarquee';
import ServiceCard from '../../../../component/cards/ServiceCard';
import { URL } from '../../../../config';
import { toast } from 'react-toastify';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router'
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';

function WorkerHome() {
  const [thumbnail, setThumbnail] = useState(undefined)
  const staff_id = sessionStorage.staff_id
  const history = useNavigate()

  const AddImageToDB = () => {
 
  }

  return (
    <div className='workerhome'>
      <WorkerNavbar />
      <center>
      <div class="spinner-border text-danger" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
        <h1>Worker Home Page</h1> 
        </center>
    </div>
  )
}

export default WorkerHome


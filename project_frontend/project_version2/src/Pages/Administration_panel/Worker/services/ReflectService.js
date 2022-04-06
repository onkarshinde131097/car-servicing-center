import React from 'react';
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import MappingService from './MappingService'
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { URL } from './../../../../config';


const ShowServices = ()=>{
    const [services, setServices] = useState([])

    let token = localStorage.getItem('token')
    console.log(token);

    useEffect(() => {
        console.log(`Profile component got loaded`)
        getServices()
    }, [])

    const getServices = () => {
        const url = `${URL}/W_servicedetails`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success') {
                console.log(result);
                toast.success('datafetched successfully...')
                setServices(result.data)
            } else {
                console.log(result);
                toast.warning('Something Went Wrong.')
            }
        })
    }

    return (
    <div className='container'>
        <WorkerNavbar />
      <h1 className="page-title">Products</h1>

        <Link to="/updateservice">
            <a className="btn btn-success">Add Service</a>
        </Link>

        {services.map((service) =>{
        return <MappingService service={service} />
        })}

        <Link to="/profileshowadmin">
            <a className="btn btn-warning">Back</a>
        </Link>
    </div>
    )
}

export default ShowServices
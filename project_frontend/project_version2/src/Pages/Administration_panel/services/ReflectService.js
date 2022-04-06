import React from 'react';
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import MappingService from './MappingService'
import { URL } from './../../../config';
import AdminNavbar from './../../../component/Navbar/AdminNavbar/AdminNavbar';

const ShowServices = ()=>{
    const [services, setServices] = useState([])
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        console.log(`Profile component got loaded`)
        getServices()
    }, [])

    const getServices = () => {
        const url = `${URL}/S_getservices`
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
                toast.warning('kuch to gadbad hain daya...')
            }
        })
    }

    return (
    <div className='container'>
        <AdminNavbar />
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
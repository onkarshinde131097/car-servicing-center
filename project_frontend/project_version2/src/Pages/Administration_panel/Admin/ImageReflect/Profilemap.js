import React from 'react';
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { URL } from './../../../../config';
import { toast } from 'react-toastify';
import MappingImage from './MappingImage';
import { useNavigate } from 'react-router';

const ProfileShow = ()=>{
    const [profile, setProfile] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        console.log(`Profile component got loaded`)
        getProfile()
    }, [])

    const getProfile = () => {
        const url = `${URL}/S_profilephoto/${sessionStorage.getItem('staff_id')}`
        let token = localStorage.getItem('token')
        console.log(token);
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
                setProfile(result.data)
            } else {
                console.log(result);
                toast.warning('kuch to gadbad hain daya...')
            }
        })
    }

    return (
    <div className='container'>
      <h1 className="page-title">Profile Image</h1>

      <Link to="/adminhome">
        <a className="btn btn-success">Admin Profile</a>
      </Link>

          {profile.map((profile) =>{
            return <MappingImage profile={profile} />
          })}
    </div>
    )
}

export default ProfileShow
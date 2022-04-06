import React, { useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { URL } from './../../../config';
import { useNavigate } from 'react-router';

function Updateservice() {
    const [thumbnail, setThumbnail] = useState(undefined)
    const [service_id, setService_Id] = useState(undefined)
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);
    
    const AddImageToDB = () => {
      if (!thumbnail) {
        toast.warning('please select Image to upload..')
      } else {
        const data = new FormData()
        data.append('image', thumbnail)
        data.append('service_id',service_id)
  
        // url to make signin api call
        const url = `${URL}/A_updateserviceimage`
  
        // make api call using axios
        const options = {
          method: 'PUT',
          headers: { 'token': token },
          data,
          url,
        };
        axios(options).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }

    useEffect((e) => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
      }
    },[])
  
    return (
      <div>
          <br />
          <div className="mb-3">
          <label htmlFor="">Thumbail : </label>
          <input
            onChange={(e) => {
              setThumbnail(e.target.files[0])
            }}
            accept="image/*"
            type="file"
            className="form-control"
          />
          </div>
          <div className="mb-3">
          <label htmlFor="">Service_Id : </label>
          <input
            onChange={(e) => {
                setService_Id(e.target.value)
            }}
            type="number"
            className="form-control"
          />
          </div>
          <div className="mb-3">
          <button onClick={AddImageToDB} className="btn btn-success">
            Add
          </button>
  
          <Link to="/showservices">
            <a className="btn btn-warning">Back</a>
          </Link>
        </div>
      </div>
    )
  }
  

export default Updateservice
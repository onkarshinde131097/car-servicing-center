import React from 'react';
import { axios } from 'axios';
import { useState } from 'react';
import { URL } from '../../config';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

function VehicleImageList() {
    const [data,setData] = useState([])

    const loadvehicleimages = () => {

      const url = `${URL}/vehicle/V_vehiclelibrary/1`

      // make api call using axios
      let token = localStorage.getItem('token')
      console.log(token);
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
      
      axios(options).then((response) => {
        // get the server result
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          setData(result.data)
          toast.success('Welcome to the application')
        }
      })
    }

    useEffect(() => {
        loadvehicleimages()
    },[])

  return (
    <ImageList
      sx={{ width: 1100, height: 900 }}
      variant="quilted"
      cols={2}
      rowHeight={900}
    >
      {data.map((item) => (
        <ImageListItem>
          <img
            src={'http://localhost:4000/' + item.vehicle_pictures}
            alt="onkar shinde"
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

export default VehicleImageList

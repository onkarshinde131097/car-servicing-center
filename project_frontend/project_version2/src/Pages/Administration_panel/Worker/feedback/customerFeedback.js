import React from 'react';
import { Col, Button } from 'react-bootstrap';
import { Box, createTheme } from '@mui/system';
import Rating from '@mui/material/Rating';
import ForumIcon from '@mui/icons-material/Forum';
import StarsIcon from '@mui/icons-material/Stars';
import { formatDate, formatDateAgo } from '../../../../Utils';
import { CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { toast } from 'react-toastify';
import { URL } from './../../../../config';

const theme = createTheme({
  palette: {
    background: {
      paper: '#fff',
    },
    text: {
      primary: '#173A5E',
      secondary: '#46505A',
    },
    action: {
      active: '#001E3C',
    },
    success: {
      dark: '#009688',
    },
  },
});

function Customerfeedback({data}) {
  const navigate = useNavigate()
  let token = localStorage.getItem('token')
  console.log(token);

  const deletefeedback = (data) => {
    const url = `${URL}/work/C_deletefeedback/${data}`
    const options = {
      method: 'DELETE',
      headers: { 'token': token },
      url,
    };
    axios(options).then((Response) => {
      const result = Response.data
      if(result.status === 'success')
      {
        toast.warning('data deleted success')
        window.location.reload()
      }
    })
  }

  return (
    <div style={{margin:'1% 5% 1% 5%'}} key={data.feedback_id}>
      { sessionStorage.getItem('customer_id') ?
      <CardActionArea onClick={() => navigate('/editfeedback', { state: { data : data } })}>
        <Col>
          <Box
            sx={{
              bgcolor: '#fff',
              boxShadow: 1,
              borderRadius: 2,
              p: 2,
              minWidth: 300,
              paddingRight:1
            }}
            style={{border:'1px solid black',marginRight:'20px'}}
          >
            <h3 style={{color:'gray-dark',textAlign:'end',fontFamily:'sans-serif',fontWeight:'bold'}}>{data.dept_name}</h3>
            <Box
            sx={{
              bgcolor: '#fff',
              boxShadow: 1,
              borderRadius: 2,
              p: 2,
              minWidth: 300,
              paddingRight:1,
              marginTop: 2,
              marginBottom: 2,
            }}
            style={{border:'1px solid black',marginRight:'20px'}}
          >
            <h2 style={{textAlign:'end'}}><h4 style={{color:'GrayText'}}><StarsIcon /> Ratings <Rating name="read-only" value={data.rating} precision={0.5} size="large" readOnly /><hr /></h4></h2>
            <ForumIcon /> Feedback<br />
            <h1 style={{margin:'0 0 0 2%'}}>{'"'}{data.feedback_data}{'"'}</h1>
          </Box>
              <Box
                sx={{
                    color: 'dark',
                    display: 'inline',
                    fontWeight: 'bold',
                    mx: 0.5,
                    fontSize: 14,
                  }}
              >
                Created by,
                <h4 style={{margin:'0 0 0 2%'}}>Mr/Mrs {data.cust_fname}{' '}{data.cust_lname}{'  '}ON{' '}{formatDate(data.createdTimestamp)}{' '}{formatDateAgo(data.createdTimestamp)}</h4>
            </Box>
          </Box>
        </Col>
        </CardActionArea>
        :
        <Col>
          <Box
            sx={{
              bgcolor: '#fff',
              boxShadow: 1,
              borderRadius: 2,
              p: 2,
              minWidth: 300,
              paddingRight:1
            }}
            style={{border:'1px solid black',marginRight:'20px'}}
          >
            <h3 style={{color:'gray-dark',textAlign:'end',fontFamily:'sans-serif',fontWeight:'bold'}}>{data.dept_name}</h3>
            <Box
            sx={{
              bgcolor: '#fff',
              boxShadow: 1,
              borderRadius: 2,
              p: 2,
              minWidth: 300,
              paddingRight:1,
              marginTop: 2,
              marginBottom: 2,
            }}
            style={{border:'1px solid black',marginRight:'20px'}}
          >
            <h2 style={{textAlign:'end'}}><h4 style={{color:'GrayText'}}><StarsIcon /> Ratings <Rating name="read-only" value={data.rating} precision={0.5} size="large" readOnly /><hr /></h4></h2>
            <ForumIcon /> Feedback<br />
            <h1 style={{margin:'0 0 0 2%'}}>{'"'}{data.feedback_data}{'"'}</h1>
          </Box>
              <Box
                sx={{
                    color: 'dark',
                    display: 'inline',
                    fontWeight: 'bold',
                    mx: 0.5,
                    fontSize: 14,
                  }}
              >
                Created by,
                <h4 style={{margin:'0 0 0 2%'}}>Mr/Mrs {data.cust_fname}{' '}{data.cust_lname}{'  '}ON{' '}{formatDate(data.createdTimestamp)}{' '}{formatDateAgo(data.createdTimestamp)}</h4>
            </Box>
          </Box>
        </Col>
        }
      <Button className='btn btn-danger' onClick={() => deletefeedback(data.feedback_id)} style={{marginTop:'1%'}}>DELETE</Button>
    </div>
  )
}

export default Customerfeedback;
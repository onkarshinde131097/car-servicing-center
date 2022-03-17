import React from 'react';
import { Col } from 'react-bootstrap';
import { Box, createTheme } from '@mui/system';
import Rating from '@mui/material/Rating';
import ForumIcon from '@mui/icons-material/Forum';
import StarsIcon from '@mui/icons-material/Stars';
import { formatDate, formatDateAgo } from '../../../../Utils';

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

function customerfeedback({data}) {
  return (
    <div style={{margin:'2% 0 0 0'}} key={data.feedback_id}>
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
                    color: 'success.dark',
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
        <button className='btn btn-outline-warning' style={{margin:'1% 0 0 0',color:'black'}} ><b>Reply to this Feedback</b></button>
    </div>
  )
}

export default customerfeedback;
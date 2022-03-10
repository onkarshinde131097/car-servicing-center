import React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/system';
import { Col } from 'react-bootstrap';
import { URL } from './../../config';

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

function Sessionpworkdatabox() {
    const [pworkdata,setPWorkData] = useState([])
  
    const loadpendingworkCountes =() =>{
      const url2 = `${URL}/admin/O_pendingworkcounts`
        axios.get(url2).then((response) => {
        const result = response.data
        if (result['status'] == 'success') {
          setPWorkData(result['data'])
          console.log(result)
        }
      })
    }
  
    useEffect(() => {
      loadpendingworkCountes()
    }, []);
  
    return (
      <ThemeProvider theme={theme}> 
        {pworkdata.map((pworkdata) => (    
          <Body4 pworkdata={pworkdata} />
        ))}
      </ThemeProvider>
    );
  }
  
  export default Sessionpworkdatabox
  
  function Body4(pworkdata) {
    var today = new Date();
    var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  
    return(
      <Col>
        <Box
          sx={{
            bgcolor: 'background.paper',
            boxShadow: 1,
            borderRadius: 2,
            p: 2,
            minWidth: 300,
            paddingRight:1
          }}
          style={{border:'1px solid black',marginRight:'20px'}}
        >
          <Box sx={{ color: 'text.secondary' }}>Sessions</Box>
          <Box sx={{ color: 'text.primary', fontSize: 34, fontWeight: 'medium' }}>
            {pworkdata.pending_work_count}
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
            {date}
          </Box>
          <Box sx={{ color: 'text.secondary', display: 'inline', fontSize: 14 }}>
            vs. last week
          </Box>
        </Box>
      </Col>
    )
}
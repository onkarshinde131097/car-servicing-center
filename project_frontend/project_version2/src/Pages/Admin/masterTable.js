import React from 'react'
import MasterTable from './../../Assets/table/tableFormat';
import './index.css'
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

function masterTable() {

  return (
    <div Container id='wholepage'>
      <br />
      <Grid container spacing={2}>
          <Grid item xs={1}></Grid>
          <Grid item xs={10}>
            <Item>
              <h1 id='header1'>Master Table</h1>
              <MasterTable />
            </Item>
          </Grid>
      </Grid>
      <div id='end'>
      </div>
    </div>
  )
}

export default masterTable
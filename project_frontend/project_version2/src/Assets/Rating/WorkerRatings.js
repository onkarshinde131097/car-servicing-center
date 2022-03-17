import React from 'react';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';

function WorkerRating({data}) {

  return (
    <Box
      sx={{
        '& > legend': { mt: 2 },
      }}
    >
      <Rating name="read-only" value={data} precision={0.5} size="large" readOnly />
    </Box>
  );
}

export default WorkerRating
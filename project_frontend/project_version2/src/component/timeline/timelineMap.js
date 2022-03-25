import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import HowToRegRoundedIcon from '@mui/icons-material/HowToRegRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import DirectionsCarRoundedIcon from '@mui/icons-material/DirectionsCarRounded';
import HotelIcon from '@mui/icons-material/Hotel';
import Typography from '@mui/material/Typography';

function CustomizedTimeline({Signup,Address}) {
  return (
    <Timeline position="alternate" style={{border:'2px solid white'}}>
      <Typography variant="h4" component="span" color="white" align='center'>
        REGISTRATION PROCESS    
      </Typography>
      <br /><br />
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary">
            <HowToRegRoundedIcon {...Address} />
          </TimelineDot>
          <TimelineConnector sx={{ bgcolor: 'white.main' }} />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span" color="primary">
            REGISTRATION - I
          </Typography>
          <Typography color="whitesmoke">Fill free to use your personal Info because, This is really secure...</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector sx={{ bgcolor: 'white.main' }} />
          <TimelineDot color='success'>
            <HomeRoundedIcon {...Signup}/>
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span" color="green">
          REGISTRATION - II
          </Typography>
          <Typography color="whitesmoke">We Need your address,<br /> Its decreases our distance....</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="secondary">
          <DirectionsCarRoundedIcon {...Signup}{...Address}/>
          </TimelineDot>
          <TimelineConnector sx={{ bgcolor: 'white.main' }} />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span" color="yellow">
          REGISTRATION - III
          </Typography>
          <Typography color={'whitesmoke'}>Just register your Vehicle, Do some Documentations and done..!!</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector sx={{ bgcolor: 'white.main' }} />
          <TimelineDot color="warning">
            <HotelIcon color="white" {...Signup}{...Address}/>
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span" color='chartreuse'>
          END OF PROCESS
          </Typography>
          <Typography color='white'>Take Sit back and Relax, We are here for your service</Typography>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}


export default CustomizedTimeline

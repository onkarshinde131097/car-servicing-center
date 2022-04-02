import React, { useEffect } from 'react';
import WorkerNavbar from '../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { Col, Row } from 'react-bootstrap';
import Sessioncustomerbox from './../../../../component/Sessions/Sessioncustomerbox';
import Sessioncworkdatabox from './../../../../component/Sessions/Sessioncworkbox';
import Sessionpworkdatabox from './../../../../component/Sessions/Sessionpworkbox';
import Sessionvehiclebox from './../../../../component/Sessions/Sessionvehiclebox';
import { useNavigate } from 'react-router';

function WorkerHome() {
  const navigate = useNavigate()

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin')
    }
  },[])
  return (
    <div>
      <WorkerNavbar />
        <br />
        <Row>
          <Col xs={3}><Sessioncustomerbox /></Col>
          <Col xs={3}><Sessionvehiclebox /></Col>
          <Col xs={3}><Sessioncworkdatabox /></Col>
          <Col xs={3}><Sessionpworkdatabox /></Col>
        </Row>
        <br />
    </div>
  )
}

export default WorkerHome
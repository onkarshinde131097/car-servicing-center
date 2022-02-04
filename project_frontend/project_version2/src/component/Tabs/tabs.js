import React from 'react';
import { Row, Col, Nav, Tab } from 'react-bootstrap'

function tabs() {
  return <div>
    <Tab.Container id="left-tabs-example" defaultActiveKey="first">
        <Row>
            <Col sm={3}>
            <Nav variant="pills" className="flex-column">
                <Nav.Item>
                <Nav.Link eventKey="first">Services</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="second">Experience</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="third">About Us</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="forth">Why we?</Nav.Link>
                </Nav.Item>
            </Nav>
            </Col>
            <Col sm={9}>
            <Tab.Content>
                <Tab.Pane eventKey="first">
                <h1>Car Servicing</h1>
                <br />
                <p>For those who aren't that mechanically sound, understanding car servicing becomes challenging. 
                However, you should know the basics when you take your car to the mechanic. 
                You want to make sure you get it back in top condition from a safety and functionality point of view and also understand what happens to your car while it is there. 
                Most cars have a minor and major maintenance scheduling cycle.<br />
                The minor services usually take place every 10,000 - 15,000 km while the major servicing process is done around every 30,000 - 45,000 km depending on 
                the model and make of the car, on how it has been driven, and the mechanic's recommendations.
                    The service depends on how the car has been driven; for instance, if the car is driven in the city, 
                it gives more pressure on it with continuous starting and stopping. Often it leads to additional work despite the basic servicing.<br />
                There are various types of services available which includes:
                <br /><br />
                <h1>Basic Service:</h1>
                <br />
                Basic services usually include a visual inspection and oil and filter change, the critical fluids in the engine such as anti-freeze, brake fluid, washer fluid, and steering fluid), are topped up. Also, to ensure the car is in the best condition possible, a check of up to 35 key components is carried out. The brakes are also checked according to manufacturer guidelines. Additional service is also recommended in case the car needs; however, not all garages do this.
                <br /><br />
                <h1>Full Service:</h1>
                <br />
                A full service usually comprises extra 15-30 additional checks on the car's components in comparison to the basic servicing. Also, along with the basic service, if the car requires any additional maintenance work, there's an additional cost.
                <br /><br />
                <h1>Major Service:</h1>
                <br />
                A major service consists of everything covered in a full service; however, it also includes a change of fuel filters, a change of spark plugs, and some other wear items/services that are suggested in the manufacturer's guidelines. This does not comprise any maintenance work or additional repair.
                <br /><br />
                <h1>Manufacturer's Service:</h1>
                <br />
                A manufacturer service consists of all wear, maintenance, and service the car needs and is considered to be the most comprehensive and expensive service available.
                </p>
                </Tab.Pane>
                <Tab.Pane eventKey="second">
                    
                </Tab.Pane>
                <Tab.Pane eventKey="second">
                </Tab.Pane>
                <Tab.Pane eventKey="second">
                </Tab.Pane>
            </Tab.Content>
            </Col>
        </Row>
    </Tab.Container>
</div>;
}

export default tabs;

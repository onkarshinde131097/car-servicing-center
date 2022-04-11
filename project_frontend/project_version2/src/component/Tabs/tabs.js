import React from 'react';
import { Row, Col, Nav, Tab } from 'react-bootstrap'

const styles = {
    heading : {
        fontFamily: 'Dancing Script',
        fontSize: '3em',
        Display: 'flex',
        fontWidth: '100%',
        fontWeight:'bolder',
    },

}

function tabs() {
  return <div style={{border:'2px solid white',padding:'5%'}}>
    <Tab.Container id="left-tabs-example" defaultActiveKey="first" style={{margin:'5%'}}>
        <Row>
            <Col sm={3}>
            <Nav variant="pills" className="flex-column">
                <Nav.Item>
                <Nav.Link eventKey="first">SERVICES</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="second">EXPERIENCE</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="third">ABOUT US</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                <Nav.Link eventKey="forth">WHY WE?</Nav.Link>
                </Nav.Item>
            </Nav>
            </Col>
            <Col sm={9}>
            <Tab.Content>
                <Tab.Pane eventKey="first">
                <h1 style={styles.heading}>Car Servicing :</h1>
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
                <h1 style={styles.heading}>Basic Service:</h1>
                <br />
                Basic services usually include a visual inspection and oil and filter change, the critical fluids in the engine such as anti-freeze, brake fluid, washer fluid, and steering fluid), are topped up. Also, to ensure the car is in the best condition possible, a check of up to 35 key components is carried out. The brakes are also checked according to manufacturer guidelines. Additional service is also recommended in case the car needs; however, not all garages do this.
                Basic services usually include a visual inspection and oil and filter change, the critical fluids in the engine such as anti-freeze, brake fluid, washer fluid, and steering fluid), are topped up. Also, to ensure the car is in the best condition possible, a check of up to 35 key components is carried out. The brakes are also checked according to manufacturer guidelines. Additional service is also recommended in case the car needs; however, not all garages do this.
                Basic services usually include a visual inspection and oil and filter change, the critical fluids in the engine such as anti-freeze, brake fluid, washer fluid, and steering fluid), are topped up. Also, to ensure the car is in the best condition possible, a check of up to 35 key components is carried out. The brakes are also checked according to manufacturer guidelines. Additional service is also recommended in case the car needs; however, not all garages do this.
                <br /><br />
                <h3 style={styles.heading}>Full Service:</h3>
                <br />
                A full service usually comprises extra 15-30 additional checks on the car's components in comparison to the basic servicing. Also, along with the basic service, if the car requires any additional maintenance work, there's an additional cost.
                A full service usually comprises extra 15-30 additional checks on the car's components in comparison to the basic servicing. Also, along with the basic service, if the car requires any additional maintenance work, there's an additional cost.
                A full service usually comprises extra 15-30 additional checks on the car's components in comparison to the basic servicing. Also, along with the basic service, if the car requires any additional maintenance work, there's an additional cost.
                <br /><br />
                <h3 style={styles.heading}>Major Service:</h3>
                <br />
                A major service consists of everything covered in a full service; however, it also includes a change of fuel filters, a change of spark plugs, and some other wear items/services that are suggested in the manufacturer's guidelines. This does not comprise any maintenance work or additional repair.
                A major service consists of everything covered in a full service; however, it also includes a change of fuel filters, a change of spark plugs, and some other wear items/services that are suggested in the manufacturer's guidelines. This does not comprise any maintenance work or additional repair.
                A major service consists of everything covered in a full service; however, it also includes a change of fuel filters, a change of spark plugs, and some other wear items/services that are suggested in the manufacturer's guidelines. This does not comprise any maintenance work or additional repair.
                <br /><br />
                <h3 style={styles.heading}>Manufacturer's Service :</h3>
                <br />
                A manufacturer service consists of all wear, maintenance, and service the car needs and is considered to be the most comprehensive and expensive service available.
                A manufacturer service consists of all wear, maintenance, and service the car needs and is considered to be the most comprehensive and expensive service available.
                A manufacturer service consists of all wear, maintenance, and service the car needs and is considered to be the most comprehensive and expensive service available.
                </p>
                </Tab.Pane>

                
                <Tab.Pane eventKey="second">
                <div style={{backgroundImage:`url('https://www.venkateshwarhospitals.com/images/online-pay-banner.jpg')`,width:'100%',padding:'1% 2% 1% 2%'}}>
                    <h1 style={{padding:'7%',fontSize:'350%',fontFamily:'sans'}}>PAYMENT GATEWAY</h1>
                    <h1 style={styles.heading}>World class for 100 years!</h1>
                </div>
                
                <br />
                <p>
                Over the past 100 years Bosch Car Service has built up a network of over 15,000 independent garages in over 150 countries.

                On January 1, 1921 the Bosch Car Service journey began when Max Eisenmann & Co company in Hamburg was named the "Official Installation and Repair Workshop of Robert Bosch AG"

                The network is now made up of carefully selected garages that meet the strict qualification requirements of Bosch and have a passion for cars and deliver great quality service.
                Bosch Car Service has been guided by Robert Bosch’s driving principles of quality and customer focus, ensuring that the high-quality standards always run throughout the business.

                All our garages are independently managed by passionate, highly driven individuals that constantly meet and exceed the quality standards set by Bosch.

                100 Years Bosch Car Service

                For everything your car needs
                The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
                Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.

                Bosch Car Service Timeline

                A 100 Year History
                Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
                </p>
                <p>
                Over the past 100 years Bosch Car Service has built up a network of over 15,000 independent garages in over 150 countries.

                On January 1, 1921 the Bosch Car Service journey began when Max Eisenmann & Co company in Hamburg was named the "Official Installation and Repair Workshop of Robert Bosch AG"

                The network is now made up of carefully selected garages that meet the strict qualification requirements of Bosch and have a passion for cars and deliver great quality service.
                Bosch Car Service has been guided by Robert Bosch’s driving principles of quality and customer focus, ensuring that the high-quality standards always run throughout the business.

                All our garages are independently managed by passionate, highly driven individuals that constantly meet and exceed the quality standards set by Bosch.

                100 Years Bosch Car Service

                For everything your car needs
                The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
                Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.

                Bosch Car Service Timeline

                A 100 Year History
                Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
                </p>
                <p>
                100 Years Bosch Car Service

                For everything your car needs
                The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
                Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.

                Bosch Car Service Timeline

                A 100 Year History
                Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
                </p>
                </Tab.Pane>
                <Tab.Pane eventKey="third">
                <div style={{backgroundImage:`url('https://www.venkateshwarhospitals.com/images/online-pay-banner.jpg')`,width:'100%',padding:'1% 2% 1% 2%'}}>
                    <h1 style={{padding:'7%',fontSize:'350%',color:'white',fontFamily:'sans',fontWeight:'bolder'}}>PAYMENT GATEWAY</h1>
                </div>
                </Tab.Pane>
                <Tab.Pane eventKey="forth">
                </Tab.Pane>
            </Tab.Content>
            </Col>
        </Row>
    </Tab.Container>
</div>;
}

export default tabs;

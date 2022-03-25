import React from 'react'; 
import { Carousel,Button,Container } from 'react-bootstrap'
import './carousel.css'

function carousel() {
  return <div id='Home'>
      <Container>
      <Carousel>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            // congratulations
            src="https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="First slide"
            />
            <Carousel.Caption>
            <h1>CONGRATULATIONS</h1>
            <h4>YOU HAVE MADE A GREAT DECISION, JUST START YOUR JOURNEY BY REGISTRATION.</h4>
            <Button href='/signin'>Signin</Button><Button href='/signup' className='btn btn-warning'>Signup</Button>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            // Pickup
            src="https://images.pexels.com/photos/8985456/pexels-photo-8985456.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260"
            alt="Second slide"
            />
            <Carousel.Caption>
            <h1>Second slide label</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            src="https://images.pexels.com/photos/8985664/pexels-photo-8985664.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Third slide"
            />
            <Carousel.Caption>
            <h1>Third slide label</h1>
            <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            src="https://images.pexels.com/photos/6873079/pexels-photo-6873079.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Third slide"
            />
            <Carousel.Caption>
            <h1>Third slide label</h1>
            <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Third slide"
            />
            <Carousel.Caption>
            <h1>Third slide label</h1>
            <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            src="https://images.pexels.com/photos/7854091/pexels-photo-7854091.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Third slide"
            />
            <Carousel.Caption>
            <h1>Third slide label</h1>
            <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={2000}>
            <img
            className="d-block w-100"
            src="https://images.pexels.com/photos/6732757/pexels-photo-6732757.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Third slide"
            />
            <Carousel.Caption>
            <h1>FEEDBACK AND RATINGS</h1>
            <h4>YOUR VALUEABLE FEEDBACK MAKES US MORE POWERFUL AND CONFIDENT TO WORK ALONG WITH YOU</h4>
            </Carousel.Caption>
        </Carousel.Item>
        </Carousel>
        </Container>
  </div>;
}

export default carousel;

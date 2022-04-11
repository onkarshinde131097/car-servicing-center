import React from "react";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { red, yellow } from '@mui/material/colors';
import { pink } from '@mui/material/colors';
import { blue } from '@mui/material/colors';
import { Row, Column, Container, FooterLink, Heading } from "./FooterStyles";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import CallIcon from '@mui/icons-material/Call';

  const styles = {

    heading1 : {
        fontFamily: 'Dancing Script',
        fontSize: '3em',
        Display: 'flex',
        fontWidth: '100%',
        fontWeight:'bolder',
        textShadow: '5px 10px 10px black',
        color:'white',
    },
    heading2 : {
      fontFamily: 'Dancing Script',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 5px 10px gray',
      color:'black',
    },
    heading3 : {
      fontFamily: 'Dancing Script',
      fontSize: '1.5em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      color:'white',
    },
  }

const Footer = () => {
  let currentDate = new Date();
  let year = currentDate.getFullYear();

  return (
    <footer
      className="text-center text-white"
      style={{ backgroundColor: "rgb(57, 54, 54)" }}
    >
      <div
        className="text-center p-4"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
      >
        <h1 style={styles.heading1}>Vehicle Servicing Center </h1>
              <p><AlternateEmailIcon sx={{ color: red[800], fontSize: 30 }} />{' '}<a href="gmail.com" style={{paddingRight:'1%'}}>vehicleservicing@gmail.com</a>{' '}<ContactMailIcon style={{paddingRight:'1%'}} sx={{ color: yellow[800], fontSize: 40 }}/>{' '}<a href="gmail.com">onkar131097@gmail.com</a></p>{' '}
      </div>
      {/* <!-- Grid container --> */}
      <div className="container p-4 pb-0">
        {/* <!-- Section: CTA --> */}
        <section className="">
          {/* <p className="d-flex justify-content-center align-items-center"> */}
            {/* <span className="me-3">
              <a className="footerText" href="test.com">
                About Us
              </a>
            </span>
            <span className="me-3">
              <a className="footerText" href="test.com">
                Book Policys
              </a>
            </span>
            <span className="me-3">
              <a className="footerText" href="test.com">
                Payment Partners
              </a>
            </span>
            <span className="me-3">
              <a className="footerText" href="test.com">
                Contact Us
              </a>
            </span> */}
        <Container>
          <Row>
           <Column>
             <Heading>About Us</Heading><hr />
             <FooterLink href="/aboutus">WHO WE ARE?</FooterLink>
             <FooterLink href="/aboutus">HISTORY</FooterLink>
             <FooterLink href="/aboutus">TESTONOMIALS</FooterLink>
           </Column>
           <Column>
             <Heading>SERVICES</Heading><hr />
             <FooterLink href="/showservices">SERVICES</FooterLink>
             <FooterLink href="/addnewinquiry">INQUIRY HERE</FooterLink>
             <FooterLink href="/addnewcomplaint">COMPLAINT</FooterLink>
             <FooterLink href="/addfeedback">FEEDBACK US</FooterLink>
           </Column>
           <Column>
             <Heading>Contact Us</Heading><hr />
             <blockquote>
              <p style={styles.heading3}><LocationOnIcon sx={{ color: blue[500], fontSize: 30 }} />{' '}Vehicle Servicing Center</p><hr />
              <p>A/P Sangli Media Corner,<br /> Bypass Road, Sangli,<br />State - Maharashtra,<br />India, 416416.</p><hr />
              <p><CallIcon sx={{ color: blue[800], fontSize: 30 }} />{' '}<a href="gmail.com" style={{paddingRight:'1%'}}>+91 9579493957, 9545303871</a></p>              
             </blockquote>
           </Column>
           <Column>
             <Heading>Social Media</Heading><hr />
              <FooterLink href="www.facebook.com">
               <i className="fab fa-facebook-f">
                 <span style={{ marginLeft: "10px" }}>
                 <FacebookIcon sx={{ color: blue[500] }} />{' '}Facebook
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="www.instagram.com">
               <i className="fab fa-instagram">
                 <span style={{ marginLeft: "10px" }}>
                   <InstagramIcon sx={{ color: pink[500] }} />{' '}Instagram
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="www.twitter.com">
               <i className="fab fa-twitter">
                 <span style={{ marginLeft: "10px" }}>
                   <TwitterIcon sx={{ color: blue[500] }} />{' '}Twitter
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="www.youtube.com">
               <i className="fab fa-youtube">
                 <span style={{ marginLeft: "10px" }}>
                   <YouTubeIcon sx={{ color: red[600] }} />{' '}Youtube
                 </span>
               </i>
              </FooterLink>
            </Column>
          </Row>
        </Container>
          {/* </p> */}
        </section>
        {/* <!-- Section: CTA --> */}
      </div>
      {/* <!-- Grid container --> */}

      {/* <!-- Copyright --> */}
      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.1)" }}
      >
        {/* © {year}{" "}
        <a className="text-white" href="test.com">
          Vehicle Servicing Center
        </a> */}
        <marquee direction="left">| Copyright © {year}{" "} VehicleServicing.com | Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders. | Contact us : Prop.Onkar Shinde Mob No. +91 9579493957 | E-Mail : onkar131097@gmail.com |</marquee>
      </div>
      {/* <!-- Copyright --> */}
    </footer>
  );
};

export default Footer;
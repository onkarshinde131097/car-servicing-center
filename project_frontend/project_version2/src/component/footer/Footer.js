import React from "react";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { red } from '@mui/material/colors';
import { pink } from '@mui/material/colors';
import { blue } from '@mui/material/colors';
import {
  Box,
  Row,
  Column,
  Container,
  FooterLink,
  Heading,
} from "./FooterStyles";

const styles = {
  
  heading1 : {
    fontFamily: 'Dancing Script',
    fontSize : '2em',
  },

  heading2 : {
    fontFamily: 'Tourney',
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
        <h1 style={styles.heading1}>Vehicle Servicing Center</h1>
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
             <Heading>About Us</Heading>
             <FooterLink href="#">Aim</FooterLink>
             <FooterLink href="#">Vision</FooterLink>
             <FooterLink href="#">Testimonials</FooterLink>
           </Column>
           <Column>
             <Heading>Services</Heading>
             <FooterLink href="#">Writing</FooterLink>
             <FooterLink href="#">Internships</FooterLink>
             <FooterLink href="#">Coding</FooterLink>
             <FooterLink href="#">Teaching</FooterLink>
           </Column>
           <Column>
             <Heading>Contact Us</Heading>
             <FooterLink href="#">Sangli</FooterLink>
             <FooterLink href="#">Satara</FooterLink>
             <FooterLink href="#">Kolhapur</FooterLink>
             <FooterLink href="#">Karad</FooterLink>
           </Column>
           <Column>
             <Heading>Social Media</Heading>
              <FooterLink href="#">
               <i className="fab fa-facebook-f">
                 <span style={{ marginLeft: "10px" }}>
                 <FacebookIcon sx={{ color: blue[500] }} />{' '}Facebook
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="#">
               <i className="fab fa-instagram">
                 <span style={{ marginLeft: "10px" }}>
                   <InstagramIcon sx={{ color: pink[500] }} />{' '}Instagram
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="#">
               <i className="fab fa-twitter">
                 <span style={{ marginLeft: "10px" }}>
                   <TwitterIcon sx={{ color: blue[500] }} />{' '}Twitter
                 </span>
               </i>
              </FooterLink>
              <FooterLink href="#">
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
        <marquee direction="left">| Copyright © 2021-2022 VehicleServicing.com | Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders. | Contact us : Prop.Onkar Shinde Mob No. +91 9579493957 | E-Mail : onkar131097@gmail.com |</marquee>
      </div>
      {/* <!-- Copyright --> */}
    </footer>
  );
};

export default Footer;
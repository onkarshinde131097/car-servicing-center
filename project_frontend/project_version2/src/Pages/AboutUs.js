import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import { Row, Col, Nav, Tab } from 'react-bootstrap'
import { Container } from 'react-bootstrap'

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
    textAlign: 'center',
    fontSize: '3em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 5px 10px gray',
    color:'black',
  },
}

function AboutUs() {
  return (
  <div>
    <br />
    <Card sx={{ display: 'flex' }}>
        <CardActionArea>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <CardContent>
              <Typography component="div" variant="h5">
                <h1 style={styles.heading3}>ABOUT US</h1>
              </Typography>
            </CardContent>
          </Box>
        </CardActionArea>
    </Card>
    <br />
    <Tab.Container id="left-tabs-example" defaultActiveKey="first" style={{margin:'5%'}}>
    <Row>
        <Col sm={12}>
          <br />
        <Nav variant="pills" className="flex-row" style={{backgroundColor:'black',opacity:'0.8',padding:'2%'}}>
            <Nav.Item>
            <Nav.Link eventKey="first" style={{color:'white'}}>SERVICES</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="second" style={{color:'white'}}>EXPERIENCE</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="third" style={{color:'white'}}>ABOUT US</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="forth" style={{color:'white'}}>DISCLAIMER</Nav.Link>
            </Nav.Item>
        </Nav>
        <br />
        </Col>
        <Col sm={12}>
        <Tab.Content>
            <Tab.Pane eventKey="first">
            {/* car detailing */}
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Car Detailing</h1><br />
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" component="div">
                      The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.
                      <br />
                    </Typography>
                  </CardContent>
                </Box>
                </CardActionArea>
              </Card>
              <br />
              <CardActionArea>
              <div style={{backgroundImage:`url('https://integratingautomobiles.com/wp-content/uploads/2019/05/sliders-01.png')`,display:'-ms-flexbox',height:'100%',padding:'25% 2% 1% 2%',color:'white'}} id='image'>
              <Typography component="div">
                <Box sx={{ letterSpacing: 30, m: 1,opacity: 0.7 }}>
                  <h1 style={{fontSize:'3em',Display:'flex',fontWidth:'100%',fontWeight:'bolder',textShadow:'5px 5px 10px black',color:'whitesmoke',marginBottom:'10%',textAlign:'center'}} id='title'>CAR DETAILING</h1><br />
                </Box>
              </Typography>
              </div>
              </CardActionArea>
              <br />
              {/* car refurbishing */}
              <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Car Refurbishing</h1><br />
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" component="div">
                      The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.
                      <br />
                    </Typography>
                  </CardContent>
                </Box>
                </CardActionArea>
              </Card>
              <br />
              <CardActionArea>
              <div style={{backgroundImage:`url('https://mymodernmet.com/wp/wp-content/uploads/2019/02/Fabian-Oefner-Disintegrating-X-Lamborghini-Miura-5.jpg')`,display:'-ms-flexbox',height:'100%',padding:'25% 2% 1% 2%',color:'white'}} id='image'>
              <Typography component="div">
                <Box sx={{ letterSpacing: 30, m: 1,opacity: 0.7 }}>
                  <h1 style={{fontSize:'3em',Display:'flex',fontWidth:'100%',fontWeight:'bolder',textShadow:'5px 5px 10px black',color:'whitesmoke',marginBottom:'10%',textAlign:'center'}} id='title'>CAR REFURBISHING</h1><br />
                </Box>
              </Typography>
              </div>
              </CardActionArea>
              <br />
              {/* car inspection */}
              <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Car Inspection</h1><br />
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" component="div">
                      The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.
                      <br />
                    </Typography>
                  </CardContent>
                </Box>
                </CardActionArea>
              </Card>
              <br />
              <CardActionArea>
              <div style={{backgroundImage:`url('https://assets.whichcar.com.au/image/upload/s--sjx_8OwZ--/ar_2.304921968787515,c_fill,f_auto,q_auto:good/v1/archive/whichcar/2018/07/12/-1/car-service.jpg')`,display:'-ms-flexbox',height:'100%',padding:'25% 2% 1% 2%',color:'white'}} id='image'>
              <Typography component="div">
                <Box sx={{ letterSpacing: 30, m: 1,opacity: 0.7 }}>
                  <h1 style={{fontSize:'3em',Display:'flex',fontWidth:'100%',fontWeight:'bolder',textShadow:'5px 5px 10px black',color:'whitesmoke',marginBottom:'10%',textAlign:'center'}} id='title'>CAR INSPECTION</h1><br />
                </Box>
              </Typography>
              </div>
              </CardActionArea>
              <br />
              {/* car washing */}
              <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Car Washing</h1><br />
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" component="div">
                      The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.
                      <br />
                    </Typography>
                  </CardContent>
                </Box>
                </CardActionArea>
              </Card>
              <br />
              <CardActionArea>
              <div style={{backgroundImage:`url('https://www.motoringresearch.com/wp-content/uploads/2021/10/001-GoWash-Payment-App.jpg')`,display:'-ms-flexbox',height:'100%',padding:'25% 2% 1% 2%',color:'white'}} id='image'>
              <Typography component="div">
                <Box sx={{ letterSpacing: 30, m: 1,opacity: 0.7 }}>
                  <h1 style={{fontSize:'3em',Display:'flex',fontWidth:'100%',fontWeight:'bolder',textShadow:'5px 5px 10px black',color:'whitesmoke',marginBottom:'10%',textAlign:'center'}} id='title'>CAR WASHING</h1><br />
                </Box>
              </Typography>
              </div>
              </CardActionArea>
              <br />
            </Tab.Pane>
            <Tab.Pane eventKey="second">
            <div style={{backgroundImage:`url('https://www.bajajgroup.company/wp-content/uploads/2019/11/Awards-Recognition-00_Beyond-Profits_Bajaj-Group.jpg')`,width:'100%',padding:'25% 2% 1% 2%',color:'white'}}>
                <h1 style={styles.heading1}>World class for 100 years!</h1>
            </div>

            <br />
            <blockquote style={{fontWeight:'bold',padding:'3%',textAlign:'justify'}}><b>
            <p>
            Over the past 100 years Bosch Car Service has built up a network of over 15,000 independent garages in over 150 countries.

            On January 1, 1921 the Bosch Car Service journey began when Max Eisenmann & Co company in Hamburg was named the "Official Installation and Repair Workshop of Robert Bosch AG"

            The network is now made up of carefully selected garages that meet the strict qualification requirements of Bosch and have a passion for cars and deliver great quality service.
            Bosch Car Service has been guided by Robert Bosch’s driving principles of quality and customer focus, ensuring that the high-quality standards always run throughout the business.
            <br /><br />
            All our garages are independently managed by passionate, highly driven individuals that constantly meet and exceed the quality standards set by Bosch.
            <br /><br />
            100 Years Bosch Car Service

            For everything your car needs
            The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
            Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.
            <br /><br />
            Bosch Car Service Timeline

            A 100 Year History
            Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
            </p>
            <p>
            Over the past 100 years Bosch Car Service has built up a network of over 15,000 independent garages in over 150 countries.

            On January 1, 1921 the Bosch Car Service journey began when Max Eisenmann & Co company in Hamburg was named the "Official Installation and Repair Workshop of Robert Bosch AG"

            The network is now made up of carefully selected garages that meet the strict qualification requirements of Bosch and have a passion for cars and deliver great quality service.
            Bosch Car Service has been guided by Robert Bosch’s driving principles of quality and customer focus, ensuring that the high-quality standards always run throughout the business.
            <br /><br />
            All our garages are independently managed by passionate, highly driven individuals that constantly meet and exceed the quality standards set by Bosch.

            100 Years Bosch Car Service
            <br /><br />
            For everything your car needs
            The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
            Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.

            Bosch Car Service Timeline

            A 100 Year History
            Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
            </p>
            <p>
            100 Years Bosch Car Service
            <br /><br />
            For everything your car needs
            The claim “for everything your car needs” is a brand claim that is echoed throughout Bosch Car Service. 
            Over the past 100 years Bosch Car Service has developed to become an all-round workshop network providing car drivers with high-quality vehicle maintenance, repair, and diagnosis.

            Bosch Car Service Timeline
            <br /><br />
            A 100 Year History
            Over the last 100 years of Bosch Car Service, Bosch has developed many automotive innovations such as anti-lock braking systems (ABS) as well as pioneering advances in common rail diesel injection systems.
            </p>
            </b></blockquote>
            </Tab.Pane>
            <Tab.Pane eventKey="third">
            <Row>
              <Col>
                <Container>
                        <img
                        className="d-block w-100"
                        // congratulations
                        src="https://www.bajajgroup.company/wp-content/uploads/2019/09/Bajaj-Heritage_Banner_Bajaj-Group-1.jpg"
                        alt="First slide"
                        height='550px'
                        />
                        <blockquote>
                          <b>
                          <br /><br />
                          For the Bajaj family, setting up an archive was the first step towards several aims. It has been an attempt to harness their history, in order to thoughtfully use it. The archive is centred around eight key personalities – Jamnalal Bajaj, Jankidevi Bajaj, Kamanayan Bajaj, Ramkrisha Bajaj, Rahul Bajaj, Shekhar Bajaj, Madhur Bajaj and Niraj Bajaj. The older personalities laid the foundations for the family’s core values, as well as the business group that stands tall today.
                          <br /><br />
                          By holding their histories, the Bajaj Heritage is already a powerful knowledge bank, and resource centre – bursting with the potential, waiting to be tapped into by employees and management of the numerous Bajaj companies. But businesses need not be the only beneficiaries. The archival material housed here is relevant to a wider audience, and will eventually be accessible to people within, and outside the organisation. This unique repository of information on the freedom struggle, Gandhian ideology and institutions, as well as business history. could attract visitors and researchers interested in these areas, and more.
                          <br /><br />
                          The most pressing of the aims however, was to tell their story. The older generation grew up surrounded by stories of the family’s history – their involvement in the freedom struggle, the institutions they established, the values they believed in. For future generations to retain their link with these stories, this heritage – it was imperative that the Bajaj Heritage come into existence.
                          </b>
                        </blockquote>
                        <br /><br />
                        <img
                        className="d-block w-100"
                        // congratulations
                        src="https://www.bajajgroup.company/wp-content/uploads/2019/09/Bajaj-Heritage_Jamnalal-Bajaj_Bajaj-Group.jpg"
                        alt="First slide"
                        height='300px'
                        />
                        <blockquote>
                        <b>
                        <br /><br />
                        The Jamnalal Bajaj Collection is a treasure trove of archival material that sheds light on all aspects of the founder’s personality. His involvement in the Indian national movement is well represented in his rare photographs – in candid, intimate settings, as well as public meetings and gatherings – with none less than Gandhiji, Jawaharlal Nehru, Sardar Vallabhai Patel, Khan Abdul Gaffar Khan, Saroijini Naidu and numerous others. Through pictures of the Nagpur Flag Satyagraha, the Jaipur Satyagraha, Congress meetings at Bajajwadi (the family bungalow at Wardha, which became a ‘national guest-house’ to Congress leaders and workers), Dhulia jail interiors, Sevagram Ashram, Mawari Vidyalaya in Bombay, – we are able to see Jamnalal the social worker, the leader, the nationalist.
                        <br /><br />
                        The other aspect of his working life – his businesses too finds representation in the Archive. Photographs of Jamnalal Bajaj inspecting the factories of Mukund Iron and Steel at Lahore, with the Birla Brothers and the Poddar family, and engaging with Tai Chin Tao, of the Chinese delegation in year, give us a deeper understanding of the founder of the Bajaj Group.
                        <br /><br />
                        His letters too are as varied in subject as they are in correspondents. We see letters soliciting advice from Gandhiji, and others dispensing financial advice to Dr. Rajendra Prasad; unpublished letters to heads of Princely States, and to his family members; on business matters, national interest issues and problems facing social reform. His diaries, written almost daily, from year to year, detail his day-to-day activities. This Collection thus truly captures the depth, and breadth of the work and world of Jamnalal Bajaj.
                        </b>
                        </blockquote>
                        <br /><br />
                        <img
                        className="d-block w-100"
                        // congratulations
                        src="https://www.bajajgroup.company/wp-content/uploads/2019/09/Bajaj-Heritage_Jankidevi-Bajaj_Bajaj-Group.jpg"
                        alt="First slide"
                        height='300px'
                        />
                        <blockquote>
                        <b>
                        <br /><br />
                        The Jamnalal Bajaj Collection is a treasure trove of archival material that sheds light on all aspects of the founder’s personality. His involvement in the Indian national movement is well represented in his rare photographs – in candid, intimate settings, as well as public meetings and gatherings – with none less than Gandhiji, Jawaharlal Nehru, Sardar Vallabhai Patel, Khan Abdul Gaffar Khan, Saroijini Naidu and numerous others. Through pictures of the Nagpur Flag Satyagraha, the Jaipur Satyagraha, Congress meetings at Bajajwadi (the family bungalow at Wardha, which became a ‘national guest-house’ to Congress leaders and workers), Dhulia jail interiors, Sevagram Ashram, Mawari Vidyalaya in Bombay, – we are able to see Jamnalal the social worker, the leader, the nationalist.
                        <br /><br />
                        The other aspect of his working life – his businesses too finds representation in the Archive. Photographs of Jamnalal Bajaj inspecting the factories of Mukund Iron and Steel at Lahore, with the Birla Brothers and the Poddar family, and engaging with Tai Chin Tao, of the Chinese delegation in year, give us a deeper understanding of the founder of the Bajaj Group.
                        <br /><br />
                        His letters too are as varied in subject as they are in correspondents. We see letters soliciting advice from Gandhiji, and others dispensing financial advice to Dr. Rajendra Prasad; unpublished letters to heads of Princely States, and to his family members; on business matters, national interest issues and problems facing social reform. His diaries, written almost daily, from year to year, detail his day-to-day activities. This Collection thus truly captures the depth, and breadth of the work and world of Jamnalal Bajaj.
                        </b>
                        </blockquote>
                        <br /><br />
                        <img
                        className="d-block w-100"
                        // congratulations
                        src="https://www.bajajgroup.company/wp-content/uploads/2019/09/Bajaj-Heritage_Madhur-Bajaj_Bajaj-Group.jpg"
                        alt="First slide"
                        height='300px'
                        />
                        <blockquote>
                        <b>
                        <br /><br />
                        The Jamnalal Bajaj Collection is a treasure trove of archival material that sheds light on all aspects of the founder’s personality. His involvement in the Indian national movement is well represented in his rare photographs – in candid, intimate settings, as well as public meetings and gatherings – with none less than Gandhiji, Jawaharlal Nehru, Sardar Vallabhai Patel, Khan Abdul Gaffar Khan, Saroijini Naidu and numerous others. Through pictures of the Nagpur Flag Satyagraha, the Jaipur Satyagraha, Congress meetings at Bajajwadi (the family bungalow at Wardha, which became a ‘national guest-house’ to Congress leaders and workers), Dhulia jail interiors, Sevagram Ashram, Mawari Vidyalaya in Bombay, – we are able to see Jamnalal the social worker, the leader, the nationalist.
                        <br /><br />
                        The other aspect of his working life – his businesses too finds representation in the Archive. Photographs of Jamnalal Bajaj inspecting the factories of Mukund Iron and Steel at Lahore, with the Birla Brothers and the Poddar family, and engaging with Tai Chin Tao, of the Chinese delegation in year, give us a deeper understanding of the founder of the Bajaj Group.
                        <br /><br />
                        His letters too are as varied in subject as they are in correspondents. We see letters soliciting advice from Gandhiji, and others dispensing financial advice to Dr. Rajendra Prasad; unpublished letters to heads of Princely States, and to his family members; on business matters, national interest issues and problems facing social reform. His diaries, written almost daily, from year to year, detail his day-to-day activities. This Collection thus truly captures the depth, and breadth of the work and world of Jamnalal Bajaj.
                        </b>
                        </blockquote>
                        <br /><br />
                </Container>
              </Col>
            </Row>
            </Tab.Pane>
            <Tab.Pane eventKey="forth" style={{padding:'1%'}}>
            <div style={{backgroundImage:`url('https://castrol.com/content/dam/castrol/country-sites/en_us/united-states/home/auto-repar-workshop/needs-website-banner.jpg')`,height:'120%',padding:'30% 2% 1% 2%',color:'white',backgroundRepeat:'no-repeat'}}>
              <h1 style={styles.heading1}>Mobile Applications are more useful<br />They are the main Resource to connect us<br /></h1>
            </div>
            <blockquote>
              <p style={{fontWeight:'bold',padding:'3%',textAlign:'justify'}}>
                1.] The information, products, and services included in or available on Bajajgroup.company may include inaccuracies or typographical errors. Changes are periodically added to the information herein. Bajajgroup.company and/or its respective suppliers/ affiliates may make improvements and/or changes on the Bajajgroup.company website at any time.
                <br /><br />
                2.] Advice received via Bajajgroup.company should not be relied upon for personal, legal, commercial or financial decisions and you should consult an appropriate professional for specific advice tailored to your situation.
                <br /><br />
                3.] Bajajgroup.company and/or its respective, affiliates, associates, representatives make no representations about the suitability, reliability, availability, timeliness and accuracy of the information, contained on the Bajajgroup.company site for any purpose. All such information. are provided on an “as is where is” basis without warranty of any kind. Bajajgroup.company and/or its respective associates, affiliates hereby disclaim all warranties and conditions with regard to the information, products, services, including all implied warranties and conditions of merchantability, fitness for a particular purpose, title and non-infringement.
                <br /><br />
                4.] In no event shall Bajajgroup.company be liable for any direct, indirect, punitive, incidental, special, consequential damages or any damages whatsoever including without limitation, damages for loss of use arising out of or in any way connected with the use or performance of the Bajajgroup.company website, with the delay or inability to use the Bajajgroup.company website or related services, the provision or failure to provide services, or for any information, products, services and related graphics obtained through the Bajajgroup.company website, or otherwise arising out of the use of the Bajajgroup.company website, whether based on contract, tort, negligence, strict liability or otherwise, even if Bajajgroup.company or any of its suppliers/affiliates has been advised of the possibility of damages. If you are dissatisfied with any portion of the Bajajgroup.company website or with any of these terms of use, your sole and exclusive remedy is to discontinue using the Bajajgroup.company website.
                <br /><br />
                5.] Bajajgroup.company reserves the right to cancel any listing at any time for any reason, with or without cause/reason, and reserves the right to prohibit or restrict access to the Services to anyone at any time, with or without cause/reason.
                <br /><br />
                6.] The material that appears on Bajajgroup.company is for informational purposes only. Despite our efforts to provide useful and accurate information, errors may appear from time to time. Before purchasing goods or services you’ve read about on Bajajgroup.company, you should confirm with our dealer any information that is important to your purchasing decision. Bajajgroup.company is not responsible for, and does not guarantee the performance of, any such goods or services.
                <br /><br />
                7.] If you rely on this service or any material available through this service, you do at your own risk. You understand and accept that there may be delays, omissions, interruptions, inaccuracies and/or other problems with the information, products and services published on this site.
                <br /><br />
                8.] This service is provided to you “as is”. Bajajgroup.company and its affiliates, agents, licensors cannot and do not warrant the accuracy, completeness, correctness, non-infringement, merchantability or fitness for a particular purpose of the information available through the service (or any information, goods or services that are referred to, advertised on, or sold through this service). Nor do they guarantee that this information will be error free or continuously available, or that the service will be free of viruses or other harmful components.
                <br /><br />
                9.] You agree that any material, information, and ideas that you transmit to this site shall be and remain the property of Bajajgroup.company.
                <br /><br />
                10.] All Transmissions shall be treated as non-confidential and non-proprietary and Bajajgroup.company shall be under no obligation of any kind with respect to such information and shall be free to reproduce, use, disclose, and distribute the Transmissions to others without limitation. Additionally, Bajajgroup.company shall be free to use any ideas, concepts, know-how, or techniques contained in such information for any purpose whatsoever including, but not limited to, developing, manufacturing, or marketing products incorporating such information.
                <br /><br />
                11.] You further agree that Bajajgroup.company may use information about your demographics and use of this site in any manner.
                <br /><br />
                12.] You agree, and are hereby put on notice, that you are prohibited from posting or transmitting to or from this Site any unlawful, threatening, libelous, defamatory, inflammatory, pornographic, or profane material or any other material that could give rise to any civil or criminal liability under law. You are solely responsible for the content of any comments you make.
                <br /><br />
                13.] Bajajgroup.company may revise these terms of use by updating this posting. You agree that in the event any portion of these Site terms of use are found to be unenforceable, the remainder of these Site terms and conditions shall remain in full force and effect. By using this Site you agree to be bound by any such revisions and should therefore periodically visit this page to determine the then current terms of use to which you are bound.
                <br /><br />
                14.] Bajajgroup.company web site may collect information from web site visitors that is not personally-identifiable, including the visitor’s operating system, browser, domain name, and the specific web pages on the Bajajgroup.company Web site that are accessed or visited. Bajajgroup.company only collects this information in the aggregate, and only uses it to improve Bajajgroup.company web site.
                <br /><br />
                15.] Bajajgroup.company informs web site visitors that when they visit Bajajgroup.company web site, Bajajgroup.company may store some information on the visitor’s computer in the form of a “cookie” or similar file. These files allow Bajajgroup.company to tailor a Website to reflect a customer’s listed or historical preferences. Most Web browsers allow Web users to exercise control over such files on their computers by erasing them, blocking them, or notifying the user when such a file is stored. Bajajgroup.company web site visitors are asked to refer to their browser’s instructions to learn about those functions.
                <br /><br />
                16.] Bajajgroup.company is not responsible for any errors, omissions or representations on any of our pages or on any links on any of our pages. We do not endorse in anyway any advertisers on our web pages. Please verify the veracity of all information on your own before undertaking any reliance. The linked sites are not under our control and we are not responsible for the contents of any linked site or any link contained in a linked site, or any changes or updates to such sites. We are providing these links to you only as a convenience, and the inclusion of any link does not imply endorsement by us of the site.
                <br /><br />
                17.] We hereby expressly disclaim any implied warranties imputed by the laws of any jurisdiction. We consider ourselves and intend to be subject to the jurisdiction only of the courts of Mumbai, Maharashtra in India. If you don’t agree with any of our Disclaimers above please do not read the material on any of our pages. The Bajajgroup.company website is offered to you conditioned on your acceptance without modification of the terms, conditions, and notices contained herein. Your use of Bajajgroup.company constitutes your agreement to all such terms, conditions, and notices.
                <br /><br />
                18.] Bajajgroup.company reserves the right to change the terms, conditions, and notices under which the Bajajgroup.company Site is offered, including but not limited to the charges associated with the use of the Bajajgroup.company site. You are responsible for regularly reviewing these terms and conditions.
                <br /><br />
                19.] The Bajajgroup.company site may contain bulletin board services, chat areas, news groups, forums, communities, personal web pages, calendars, and/or other message or communication facilities designed to enable you to communicate with the public at large or with a group (collectively, “Communication Services”), you agree to use the Communication Services only to post, send and receive messages and material that are proper and related to the particular Communication Service. By way of example, and not as a limitation, you agree that when using a Communication Service, you will not:
                <br /><br />
                # Defame, abuse, harass, stalk, threaten or otherwise violate the legal rights (such as rights of privacy and publicity) of others.
                <br /># Publish, post, upload, distribute or disseminate any inappropriate, profane, defamatory, infringing, obscene, indecent or unlawful topic, name, material or information.
                <br /># Upload files that contain software or other material protected by intellectual property laws (or by rights of privacy of publicity) unless you own or control the rights thereto or have received all necessary consents.
                <br /># Upload files that contain viruses, corrupted files, or any other similar software or programs that may damage the operation of another’s computer.
                <br /># Advertise or offer to sell or buy any goods or services for any business purpose, unless such Communication Service specifically allows such messages.
                <br /># Conduct or forward surveys, contests, pyramid schemes or chain letters.
                <br /># Download any file posted by another user of a Communication Service that you know, or reasonably should know, cannot be legally distributed in such manner.
                <br /># Falsify or delete any author attributions, legal or other proper notices or proprietary designations or labels of the origin or source of software or other material contained in a file that is uploaded.
                <br /># Restrict or inhibit any other user from using and enjoying the Communication Services.
                <br /># Violate any code of conduct or other guidelines which may be applicable for any particular Communication Service.
                <br /># Harvest or otherwise collect information about others, including e-mail addresses, without their consent.
                <br /># Violate any applicable laws or regulations.
                <br /><br />
                20.] Bajajgroup.company has no obligation to monitor the Communication Services. However, Bajajgroup.company reserves the right to review materials posted to a Communication Service and to remove any materials in its sole discretion. Bajajgroup.company reserves the right to terminate your access to any or all of the Communication Services at any time without notice for any reason whatsoever.
                <br /><br />
                21.] Bajajgroup.company reserves the right at all times to disclose any information as necessary to satisfy any applicable law, regulation, legal process or governmental request, or to edit, refuse to post or to remove any information or materials, in whole or in part, in the sole discretion of Bajajgroup.company.
                <br /><br />
                22.] Always use caution when giving out any personally identifying information about yourself or your children in any Communication Service. Bajajgroup.company does not control or endorse the content, messages or information found in any Communication Service and, therefore, Bajajgroup.company specifically disclaims any liability with regard to the Communication Services and any actions resulting from your participation in any Communication Service.
                <br /><br />
                23.] Materials uploaded to a Communication Service may be subject to posted limitations on usage, reproduction and/or dissemination, you are responsible for adhering to such limitations if you download the materials.
                <br /><br />
                24.] No compensation will be paid with respect to the use of your submissions, as provided herein. Bajajgroup.company is under no obligation to post or use any Submission you may provide and may remove any Submission at any time in the sole discretion of Bajajgroup.company.
                <br /><br />
                25.] By posting, uploading, inputting, providing or submitting your Submission you warrant and represent that you own or otherwise control all of the rights to your Submission as described in this section including, without limitation, all the rights necessary for you to provide, post, upload, input or submit the Submissions.
                <br /><br />
                26.] Software (if any) that is made available to download from the Bajajgroup.company site, excluding software that may be made available by end-users through a Communication Service, (“Software”) is the end work of the software provider. Your use of the Software is governed by the terms of the end user license agreement, if any, which accompanies or is included with the Software (“License Agreement”). You may not install or use any Software that is accompanied by or includes a License Agreement unless you first agree to the License Agreement terms.
                <br /><br />
                27.] Bajajgroup.company reserves the right, in its sole discretion, to terminate your access to any or all of the Bajajgroup.company web site and the related services or any portion thereof at any time, without notice.
                <br /><br />
                28.] This agreement is governed by the laws of India. You hereby consent to the exclusive jurisdiction and venue of courts in Mumbai, Mahrashtra, India, in all disputes arising out of or relating to the use of Bajajgroup.company. Use of Bajajgroup.company is unauthorized in any jurisdiction that does not give effect to all provisions of these terms and conditions, including without limitation this paragraph.
                <br /><br />
                29.] You agree that no joint venture, partnership, employment, or agency relationship exists between you and Bajajgroup.company as a result of this agreement or use of the Bajajgroup.company site. Performance of this agreement by Bajajgroup.company is subject to existing laws and legal process, and nothing contained in this agreement is in derogation of the rights of Bajajgroup.company to comply with governmental, court and law enforcement requests or requirements relating to your use of Bajajgroup.company or information provided to or gathered by Bajajgroup.company with respect to such use.
                <br /><br />
                30.] Unless otherwise specified herein, this agreement constitutes the entire agreement between the user and Bajajgroup.company with respect to the Bajajgroup.company Site and it supersedes all prior or contemporaneous communications and proposals, whether electronic, oral or written, between the user and Bajajgroup.company with respect to the Bajajgroup.company site. A printed version of this agreement and of any notice given in electronic form shall be admissible in judicial or administrative proceedings based upon or relating to this agreement to the same extent and subject to the same conditions as other business documents and records originally generated and maintained in printed form.
                <br /><br />
                31.] Bajajgroup.company cannot screen, censor or otherwise control the listings or any transactions, including whether a listing is accurately described, whether an item can be legally purchased or sold in your jurisdiction, or whether a transaction will be completed as described by the seller or the buyer. Further, Bajajgroup.company cannot control or warrant the behavior of the users of the Services. As such, your use of this section is at your own risk, and Bajajgroup.company disclaims any liability with regard to use of the Services and any actions resulting from your or any other party’s participation in the Services.
                <br /><br />
                32.] You hereby agree to release Bajajgroup.company, its suppliers, service partners, agents, employees, consultants, officers and directors from all claims, demands and damages, whether actual or consequential, of every kind, whether known or unknown, disclosed or undisclosed, arising out of or relating to any and all listings, transactions, or any other use of Bajajgroup.company web site.
                <br /><br />
                33.] Because Bajajgroup.company is not involved in any transactions between you and other users of the Services, Bajajgroup.company cannot and will not be involved in resolving any disputes relating to any completed or uncompleted transaction for the purchase or sale of listed goods
                <br /><br />
                34.] The Company is not responsible for any pornographic material, restricted secrets or controlled content or material in any form, which may be uploaded by Registered Users/third parties onto the Web site. All submissions of this nature are unauthorized by the Company and it shall use its best efforts to remove any such submission as soon as it is notified of the same. Bajajgroup.company is not responsible for and will not be liable for, any conduct, failure to act, product or services of Bajajgroup.company affiliated web sites, including, without limitation, the manner and timing of opportunities to accumulate or use Bajajgroup.company and any malfunction, breach of warranty or injury or damage suffered as a result of the products or services offered by any Bajajgroup.company affiliated website.
                <br /><br />
                35.] The Bajajgroup.company web site may contain links to other Web Sites. The Linked Sites are not under the control of Bajajgroup.company and Bajajgroup.company is not responsible for the contents of any Linked Site, including without limitation any link contained in a Linked Site, or any changes or updates to a Linked Site. Bajajgroup.company is providing these links to you only as a convenience, and the inclusion of any link does not imply endorsement by Bajajgroup.company of the site or any association with its operators.
                <br /><br />
                36.] Bajajgroup.company does not warrant that any web site that it administers within the scope of the Bajajgroup.company programme or any linked web site is free from viruses or other destructive materials, and the website and its affiliates shall not be liable for any damage caused to the Registered User’s hardware or software as a result of the Registered User’s participation in the Bajajgroup.company programme. Bajajgroup.company does not warrant that Registered User will be able to access any web sites administered by Bajajgroup.company and the Bajajgroup.company will not be liable for any damages suffered by the Registered User as a result of not being able to access such web sites.
                <br /><br />
                37.] Bajajgroup.company sometimes contain links to other websites whose privacy policies may be different to ours. Visitors should consult the other sites’ privacy notices as Bajajgroup.company has no control over information that is submitted to, or collected by, these third parties.
                <br /><br />
                38.] Bajajgroup.company also use a reputable third party to serve the advertisements that the users/viewers see on Bajajgroup.company pages. In the course of serving advertisements, Bajajgroup.company third-party advertiser may place or recognise a unique “cookie” on your browser and may use information (not including your name, address, e-mail address) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.
                <br /><br />
                39.] Bajajgroup.company website(s) has links to other website(s) in the World Wide Web. The privacy policies of these website(s) is not under Bajajgroup.company control. Once you leave Bajajgroup.company servers, use of any information you provide is governed by the privacy policy of the operator of the site you are visiting. It is advisable to read their privacy policies for further information.
              </p>
              </blockquote>
            </Tab.Pane>
        </Tab.Content>
        </Col>
        <Col sm={12}>
        <Nav variant="pills" className="flex-row" style={{backgroundColor:'black',opacity:'0.8',padding:'2%'}}>
            <Nav.Item>
            <Nav.Link eventKey="first" style={{color:'white'}}>SERVICES</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="second" style={{color:'white'}}>EXPERIENCE</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="third" style={{color:'white'}}>ABOUT US</Nav.Link>
            </Nav.Item>
            <Nav.Item>
            <Nav.Link eventKey="forth" style={{color:'white'}}>DISCLAIMER</Nav.Link>
            </Nav.Item>
        </Nav>
        <br />
        </Col>
    </Row>
</Tab.Container>
</div>
  );
}

export default AboutUs
import React, { useEffect } from 'react'
import axios from 'axios';
import { useState } from 'react';
import { Table,Form, Col, Row, Button } from 'react-bootstrap'
import { toast } from 'react-toastify';
import { URL } from './../../../../config';
import { useLocation,useNavigate } from 'react-router';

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
      fontSize: '5em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 5px 10px black',
      color:'white',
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

function PaymentProcess() {
    const [gateway,setGateway] = useState('')
    const [bank,setBank] = useState('')
    const [cardnumber,setCardNumber] = useState(0)
    const [month,setMonth] = useState(0)
    const [year,setYear] = useState(0)
    const [cvv,setCVV] = useState('')
    const { state } = useLocation()
    const { data,sum } = state
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);
  
    const PaymentSuccessDetails = () => {
        if(gateway.length == 0)
        {
            toast.warning('Please select any gateway from list...')
        }
        else if(bank.length == 0)
        {
            toast.warning('Please select any bank from list...')
        }
        else if(month == 0)
        {
            toast.warning('Please select any ExpiryMonth from list...')
        }
        else if(year == 0)
        {
            toast.warning('Please select any ExpiryYear from list...')
        }
        else if(cvv.length == 0)
        {
            toast.warning('Please enter CVV Number...')
        }
        else if(cardnumber == 0)
        {
            toast.warning('Please enter Card Number...')
        }
        else
        {
            const url = `${URL}/customer/C_paymentprocess/${data.invoice_no}`
            const options = {
                method: 'PUT',
                headers: { 'token': token },
                url,
            };
            axios(options).then((Response) => {
                const result = Response.data
                if(result.status === 'success')
                {
                    console.log(result);
                    toast.success('payment succeeded')
                    navigate('/home')
                }
            })
        }
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
    },[])

  return (
    <div>
        <div style={{backgroundImage: `url('https://w0.peakpx.com/wallpaper/349/790/HD-wallpaper-black-floral-background-black-backgrounds-vintage-floral-pattern-black-vintage-background-floral-patterns-black-damask-pattern-gray-retro-backgrounds-floral-vintage-pattern-vintage-backgrounds.jpg')`,width:'100%'}}>
        <div style={{backgroundImage:`url('https://www.venkateshwarhospitals.com/images/online-pay-banner.jpg')`,width:'100%',padding:'10% 2% 10% 2%'}}>
            <h1 style={styles.heading2}>Payment Process Screen</h1>
        </div>
        <Table width={100}>
            <Row>
                <Col style={{margin:'2%',fontSize:'120%'}} xs={5}>
                    <h2 style={{color:'white'}}>Customer Details</h2>
                    <Row className="mb-3" style={{color:'white'}}>
                        <Form.Group as={Col} xs={3}>
                        <Form.Label>Customer_Id</Form.Label>
                        <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontSize:'110%'}} />
                        </Form.Group>

                        <Form.Group as={Col}>
                        <Form.Label>Customer_Name</Form.Label>
                        <Form.Control type="text" value={`${sessionStorage.getItem('first_name')}${' '}${sessionStorage.getItem('last_name')}`} style={{fontSize:'110%'}}/>
                        </Form.Group>
                    </Row>
                    <Row className="mb-3" style={{color:'white'}}>
                        <Form.Group as={Col}>
                        <Form.Label>vehicle_No</Form.Label>
                        <Form.Control type="text" value={sessionStorage.getItem('email')} style={{fontSize:'110%'}}/>
                        </Form.Group>
                    </Row>
                    <br />
                    <Row className="mb-3" style={{color:'white',fontSize:'170%'}}>
                        <Form.Group as={Col}>
                            <Form.Label>Payeble Amount</Form.Label>
                        </Form.Group>

                        <Form.Group as={Col}>
                            <Form.Control type="text" value={`${'$'}${' '}${sum}`} style={{fontSize:'140%'}}/>
                        </Form.Group>
                    </Row>
                </Col>
                <Col style={{border:'2px solid white',margin:'2% 0 2% 0'}} xs={6}>
                <h2 style={{color:'white'}}>Payment Methods</h2>
                    <Row className="mb-3" style={{color:'white',fontSize:'120%'}}>
                        <Form.Group as={Col}>
                            <Form.Label>Choose payment gateway</Form.Label>
                                <Form.Select onChange={(e) => setGateway(e.target.value)}>
                                    <option>...select payment method</option>
                                    <option>CREADIT CARD</option>
                                    <option>DEBIT CARD</option>
                                    <option>VISA CARD</option>
                                    <option>MASTER CARD</option>
                                    <option>RUPAY CARD</option>
                                </Form.Select>
                        </Form.Group>
                        <Form.Group as={Col}>
                            <Form.Label>Select Bank</Form.Label>
                                <Form.Select onChange={(e) => setBank(e.target.value)}>
                                    <option>...select bank</option>
                                    <option>STATE BANK OF INDIA</option>
                                    <option>AXIS BANK</option>
                                    <option>BANK OF BARODA</option>
                                    <option>MAHARASHTRA BANK</option>
                                    <option>BANK OF INDIA</option>
                                </Form.Select>
                        </Form.Group>
                    </Row>
                    <Row className="mb-3" style={{color:'white',fontSize:'120%'}}>
                        <Form.Group as={Col}>
                            <Form.Label>Card Holder Name</Form.Label>
                            <Form.Control type="text" placeholder='Enter Card Holder Name..' value={`${sessionStorage.getItem('first_name')}${' '}${sessionStorage.getItem('last_name')}`} style={{fontSize:'140%'}}/>
                        </Form.Group>
                    </Row>
                    <Row className="mb-3" style={{color:'white',fontSize:'120%'}}>
                        <Form.Group as={Col}>
                            <Form.Label>Card Number</Form.Label>
                            <Form.Control type="number" min={0} placeholder='Enter Card Number..' style={{fontSize:'140%'}} onChange={(e) => setCardNumber(e.target.value)}/>
                        </Form.Group>
                    </Row>
                    <Row className="mb-3" style={{color:'white',fontSize:'150%'}}>
                        <Col  xs={1}>
                            <Form.Group as={Col}>
                            </Form.Group>
                        </Col>
                        <Col >
                            <Form.Label>Select Month</Form.Label>
                            <Form.Select onChange={(e) => setMonth(e.target.value)}>
                                <option>...select Month</option>
                                <option>01</option>
                                <option>02</option>
                                <option>03</option>
                                <option>04</option>
                                <option>05</option>
                                <option>06</option>
                                <option>07</option>
                                <option>08</option>
                                <option>09</option>
                                <option>10</option>
                                <option>11</option>
                                <option>12</option>
                            </Form.Select>
                        </Col>
                        <Col>
                        <Form.Label>Select Year</Form.Label>
                            <Form.Select onChange={(e) => setYear(e.target.value)}>
                                <option>...select Year</option>
                                <option>1995</option>
                                <option>1996</option>
                                <option>1997</option>
                                <option>1998</option>
                                <option>1999</option>
                                <option>2000</option>
                                <option>2001</option>
                                <option>2002</option>
                                <option>2003</option>
                                <option>2004</option>
                                <option>2005</option>
                                <option>2006</option>
                                <option>2007</option>
                                <option>2008</option>
                                <option>2009</option>
                                <option>2010</option>
                                <option>2011</option>
                                <option>2012</option>
                                <option>2013</option>
                                <option>2014</option>
                                <option>2015</option>
                                <option>2016</option>
                                <option>2017</option>
                                <option>2018</option>
                                <option>2019</option>
                                <option>2020</option>
                                <option>2021</option>
                                <option>2022</option>
                            </Form.Select>
                        </Col>
                        <Col>
                            <Form.Group as={Col}>
                                <Form.Label>CVV</Form.Label>
                                <Form.Control type="text" placeholder='Enter CVV number..' onChange={(e) => setCVV(e.target.value)}/>
                            </Form.Group>
                        </Col>
                        <Col xs={1}>
                            <Form.Group as={Col}>
                            </Form.Group>
                        </Col>
                    </Row>
                    <div style={{alignItems:'end'}}>
                        <Button className='btn btn-warning' onClick={() => PaymentSuccessDetails()}>
                            Send Payment
                        </Button>
                    </div>
                </Col>
            </Row>
        </Table>
        <br />
        <h1 style={{color:'white',textAlign:'center'}}>PAYMENT PARTENERS</h1>
            <div style={{margin:'0 10% 0 10%',padding:'0 0 2% 0',width:'100%'}}>
                <img src='https://www.jtc.lk/wp-content/uploads/2021/02/Visa-Maste-Amex-Discovery-Diners.fw_-2-e1612343335425.png' alt='payment_parteners'/>
            </div>
        </div>
        
    </div>
  )
}

export default PaymentProcess
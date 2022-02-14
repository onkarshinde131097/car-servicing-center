const express = require('express')
const db = require('../../db')
const utils = require('../../util')
const cryptojs = require('crypto-js')

const router = express.Router()

/* 
CREATE TABLE customer_details
(
customer_id integer primary key auto_increment,
add_id integer,
worker_id integer ,
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
undertaken_status boolean
);
*/

//customer sign_up
router.post('/add_customer',(request, response) => {
    const { first_name, last_name, email, password, mobile_no } = request.body
    const crypto_password = cryptojs.MD5(password)
    
    const statement = 
    `
    INSERT INTO 
    customer_details (first_name, last_name, email, password, mobile_no)
    VALUES
    ('${first_name}', '${last_name}', '${email}', '${crypto_password}', '${mobile_no}')
    `
    const connection = db.openConnection()
      connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

//customer sign_in
router.post('/customer',(request, response) => {
    const { email, password } = request.body
    const crypto_password = cryptojs.MD5(password)
    const connection = db.openConnection()

    const statement = 
    `select customer_id, first_name, last_name, email, password, mobile_no from customer_details where email = '${email}' and password = '${crypto_password}'`
    
    connection.query(statement, (error, users) => {
        
        connection.end()
    
        if (error) {
          response.send(utils.createResult(error))
        } else if (users.length == 0) {
          // there is no user matching the criteria
          response.send(utils.createResult('user not found'))
        } else {
          const user = users[0]
          response.send(utils.createResult(null, user))
        }
    })
})


//view all customers
router.get('/', (request, response) => {
  // const { id } = request.params
 
   const statement = `
     select 
     customer_id,
     first_name,
     last_name,
     email,
     mobile_no,
     undertaken_status
     from customer_details
   `
 
   const connection = db.openConnection()
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
 })
 
 
 //view perticular customer
 router.get('/:customer_id', (request, response) => {
   const { customer_id } = request.params
 
   const statement = `
     select 
     first_name,
     last_name,
     email,
     mobile_no,
     undertaken_status
     from customer_details
     where 
     customer_id = ${customer_id}
   `
 
   const connection = db.openConnection()
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
 })


 //Delete Customer
router.delete('/:customer_id', (request, response) => {
  const { customer_id } = request.params

  const statement = `
    delete from customer_details
    where
    customer_id = ${customer_id} 
  `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})




module.exports=router
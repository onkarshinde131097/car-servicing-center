const express = require('express')
const db = require('../../db')
const utils = require('../../util')
const cryptojs = require('crypto-js')

const router = express.Router()

//customer sign_up with validation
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

//customer sign_in with validation
router.post('/customer',(request, response) => {
    const { email, password } = request.body
    const crypto_password = cryptojs.MD5(password)
    const connection = db.openConnection()

    const statement = 
    `
    select 
    customer_id, first_name, last_name, email, password, mobile_no 
    from customer_details 
    where 
    email = '${email}' 
    and 
    password = '${crypto_password}'
    `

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

//customer update details with validation
router.put('/C_updatedetails/:customer_id',(request, response) => {
  const { customer_id,first_name,last_name,mobile_no,email } = request.body

  const connection = db.openConnection()
  
  const emailstatement = 
  `
  select * from customer_details where email = '${email}'
  `
  if(emailstatement == null)
  {
    const statement = 
    `
    update
    customer_details
    set
    first_name = '${first_name}',
    last_name = '${last_name}',
    email = '${email}',
    mobile_no = '${mobile_no}'
    where
    customer_id = ${customer_id}
    `

    connection.query(statement, (error, users) => {
      connection.end()
      response.send(utils.createResult(error,result))
    })
  }
  else
  {
    response.send("This email address is already exist, Sorry Data fail to update")
  }
})

//customer update password with validation 
router.put('/C_updatepassword/:customer_id',(request, response) => {
  const { customer_id,password } = request.body
  const crypto_password = cryptojs.MD5(password)
  const connection = db.openConnection()
  
  const oldPassword = 
  `
  select password from customer_details where password = '${crypto_password}'
  `
  if(oldPassword != crypto_password)
  {
    const statement = 
    `
    update
    customer_details
    set
    password = '${crypto_password}'
    where
    customer_id = ${customer_id}
    `
    connection.query(statement, (error, users) => {
      connection.end()
      response.send(utils.createResult(error,result))
    })
  }
  else
  {
    response.send("You are entering Old password again, please enter passowrd different than Old password")
  }
})

//
router.put('/C_updatepassword/:customer_id',(request, response) => {

})
module.exports=router
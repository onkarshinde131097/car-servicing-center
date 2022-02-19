const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../../db')
const utils = require('../../../util')
const cryptojs = require('crypto-js')
const router = express.Router()

//WORKER SIGNUP (ADMIN IS AUTHORISED)
router.post('/W_signup', (request, response) => {
    const { first_name, last_name, email, password,mobile_no } = request.body
  
    const statement = `
    insert into
    administrator(first_name, last_name, email, password,mobile_no,role)
    values 
    ('${first_name}', '${last_name}', '${email}', '${password}','${mobile_no}','Worker')
    `
      
    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
  })
  
  //WORKER SIGNIN
  router.post('/W_signin', (request, response) => {
    const { email, password } = request.body
    const crypto_password = cryptojs.MD5(password)

    const statement = `
    select 
    staff_id,dept_id,add_id,first_name,last_name,email,password,mobile_no,role 
    from 
    administrator
    where
    email = '${email}'
    AND
    password = '${crypto_password}'
    `
  
    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
  })



//Update Worker Details
router.put('/W_updatedetails', (request, response) => {
  const {  first_name,last_name, mobile_no, staff_id } = request.body
  const connection = db.openConnection()

  const statement = `
    update administrator
    set 
    first_name = '${first_name}', 
    last_name= '${last_name}', 
    mobile_no = '${mobile_no}'
    where
    staff_id = ${staff_id}
    and 
    role = 'worker'
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})


//Delete Worker
router.delete('/W_delete', (request, response) => {
  const { staff_id } = request.body
  const statement = 
  `
  delete from 
  administrator
  where
  staff_id = ${staff_id} 
  and 
  role = 'Worker'
  `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

//view all workers
router.get('/W_getlist', (request, response) => {

   const statement = 
    `
    select 
    *
    from administrator
    where
    role = 'worker'
    `
  
   const connection = db.openConnection()
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
 })

//view perticular Worker
router.get('/W_getdetails', (request, response) => {
  const { staff_id } = request.params

  const statement = 
    `
    select 
    *
    from administrator
    where 
    staff_id = ${staff_id}
    and 
    role = 'worker'
    `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// Update Salary of Worker
router.put('/W_updatedetails', (request, response) => {
  const { salary } = request.body
  const connection = db.openConnection()

  const statement = `
    update 
    administrator
    set 
    salary = ${salary}
    where
    staff_id = ${staff_id}
    and 
    role = 'worker'
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})


module.exports = router
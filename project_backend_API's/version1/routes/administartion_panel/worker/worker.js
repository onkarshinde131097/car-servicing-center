const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../../db')
const utils = require('../../../util')
const cryptojs = require('crypto-js')
const router = express.Router()

/*
-- ADMINISTRATOR --
staff_id integer primary key auto_increment,
add_id integer,
dept_id integer,
profile_photo varchar(512),
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
documents varchar(512),
role varchar(50)
*/ 

//WORKER SIGNUP (ADMIN IS AUTHORISED)
router.post('/addWorker', (request, response) => {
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
  router.post('/', (request, response) => {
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


module.exports = router
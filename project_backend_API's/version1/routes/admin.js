const { request } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../db')
const utils = require('../util')

const router = express.Router()

/*admin_id integer primary key auto_increment,
worker_id integer,
dept_id integer,
add_id integer,
profile_photo varchar(512),
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
documents varchar(512)*/ 

router.post('/add', (request, response) => {
    const { first_name, last_name, email, password,mobile_no } = request.body
  
    const statement = `
      insert into admin_details
        (first_name, last_name, email, password,mobile_no )
      values 
        ('${first_name}', '${last_name}', '${email}', '${password}','${mobile_no}')
    `
    console.log(statement);
  
    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
  })

module.exports=router

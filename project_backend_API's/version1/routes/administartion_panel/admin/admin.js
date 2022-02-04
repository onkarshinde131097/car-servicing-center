const express = require('express')
const db = require('../../../db')
const utils = require('../../../util')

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

// ADMIN SIGNUP
router.post('/add', (request, response) => {
  const { first_name, last_name, email, password,mobile_no,role } = request.body

  const statement = `
  insert into
  administrator(first_name, last_name, email, password,mobile_no,role )
  values 
  ('${first_name}', '${last_name}', '${email}', '${password}','${mobile_no}','Admin')
  `
  
  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// ADMIN SIGNIN
router.post('/', (request, response) => {
  const { email, password } = request.body
  const crypto_password = cryptojs.MD5(password)

  const statement = `
  select staff_id,dept_id,add_id,first_name,last_name,email,password,mobile_no,role from 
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

// MASTER SEARCH
router.get('/master', (request, response) => {
  const { chasis_no,service_name,customer_id,staff_id,model,company_name } = request.query

  const conditions = []

  if (chasis_no) {
    conditions.push(` chasis_no like '%${chasis_no}%' `)
  }

  if (service_name) {
    conditions.push(` service_name like '%${service_name}%' `)
  }

  if (customer_id) {
    conditions.push(` customer_id = ${customer_id} `)
  }

  if (staff_id) {
    conditions.push(` staff_id = ${staff_id} `)
  }

  if (model) {
    conditions.push(` model like '%${model}%' `)
  }

  if (company_name) {
    conditions.push(` company_name like '%${company_name}%' `)
  }

  let where = ''
  if (conditions.length > 0) {
    where = ` ${conditions.join(' and ')} `
  }

  const statement = `
      SELECT
      ad.Staff_id,
      ad.First_name,
      ad.Last_name,
      dd.dept_name,
      cd.customer_id,
      cd.first_name,
      cd.last_name,
      vd.company_name,
      vd.model,
      vd.chasis_no,
      vd.rto_reg_no,
      vi.inspection_date,
      vi.inspection_status,
      sj.service_id,
      sd.service_name,
      sj.service_cost
      FROM administrator ad 
      INNER JOIN vehicle_inspection vi
      on ad.staff_id = vi.staff_id
      INNER JOIN vehicle_details vd
      on vd.vehicle_id = vi.vehicle_id
      INNER JOIN dept_details dd 
      on ad.dept_id = dd.dept_id
      INNER JOIN customer_details cd
      on cd.customer_id = vi.customer_id
      INNER JOIN servicing_job_details sj 
      on vi.vehicle_inspection_id = sj.vehicle_inspection_id
      INNER JOIN service_details sd 
      on sd.service_id = sj.service_id
      where
      ${where}
      `
  // console.log(statement);
  const connection = db.openConnection()
  connection.query(statement, (error, blogs) => {
    connection.end()
    response.send(utils.createResult(error, blogs))
  })
})


// PAYMENT PAGE
router.get('/payment', (request, response) => {
  const { chasis_no,service_name,customer_id,staff_id,model,company_name } = request.query

  const conditions = []

  if (chasis_no) {
    conditions.push(` chasis_no like '%${chasis_no}%' `)
  }

  if (service_name) {
    conditions.push(` service_name like '%${service_name}%' `)
  }

  if (customer_id) {
    conditions.push(` customer_id = ${customer_id} `)
  }

  if (model) {
    conditions.push(` model like '%${model}%' `)
  }

  if (company_name) {
    conditions.push(` company_name like '%${company_name}%' `)
  }

  let where = ''
  if (conditions.length > 0) {
    where = ` ${conditions.join(' and ')} `
  }

  // sj.service_id,
  // sd.service_name,

  const statement = `
      SELECT
      cd.customer_id,
      cd.first_name,
      cd.last_name,
      vd.company_name,
      vd.model,
      vd.chasis_no,
      vd.rto_reg_no,
      sum(sj.service_cost)
      FROM administrator ad 
      INNER JOIN vehicle_inspection vi
      on ad.staff_id = vi.staff_id
      INNER JOIN vehicle_details vd
      on vd.vehicle_id = vi.vehicle_id
      INNER JOIN dept_details dd 
      on ad.dept_id = dd.dept_id
      INNER JOIN customer_details cd
      on cd.customer_id = vi.customer_id
      INNER JOIN servicing_job_details sj 
      on vi.vehicle_inspection_id = sj.vehicle_inspection_id
      INNER JOIN service_details sd 
      on sd.service_id = sj.service_id
      where ${where}
      `
  // console.log(statement);
  const connection = db.openConnection()
  connection.query(statement, (error, blogs) => {
    connection.end()
    response.send(utils.createResult(error, blogs))
  })
})

module.exports=router

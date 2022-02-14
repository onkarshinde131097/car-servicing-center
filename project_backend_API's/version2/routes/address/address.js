const { request } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()


/*
add_id integer primary key auto_increment,
admin_id integer,
worker_id integer,
customer_id integer,
country varchar(50),
state varchar(50),
district varchar(50),
city varchar(50),
area varchar(100),
postal_code int(10)
*/

router.post('/admin/:admin_id', (request, response) => {
  const {admin_id} = request.params
  const{country, state, district, city, area, postal_code}=request.body
  
    const statement = `
      insert into address
        (country, state, district, city,area,postal_code,admin_id)
      values 
        ('${country}', '${state}', '${district}', '${city}','${area}','${postal_code}','${admin_id}')
    `
    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })

  })

  router.post('/customer/:customer_id', (request, response) => {
    const {customer_id} = request.params
    const {country, state, district, city, area, postal_code}=request.body
    
      const statement = `
        insert into address
          (country, state, district, city,area,postal_code,customer_id)
        values 
          ('${country}', '${state}', '${district}', '${city}','${area}',${postal_code},${customer_id})
      `
      const connection = db.openConnection()
      connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
      })
  
    })

    router.post('/worker/:worker_id', (request, response) => {
      const {worker_id} = request.params
      const{country, state, district, city, area, postal_code}=request.body
      
        const statement = `
          insert into address
            (country, state, district, city, area, postal_code, worker_id)
          values 
            ('${country}', '${state}', '${district}', '${city}','${area}','${postal_code}','${worker_id}')
        `

        const connection = db.openConnection()
        connection.query(statement, (error, result) => {
          connection.end()
          response.send(utils.createResult(error, result))
        })
    
      })
    
  
  
module.exports=router
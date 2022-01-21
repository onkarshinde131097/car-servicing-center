const { request } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../db')
const utils = require('../util')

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

router.post('/:admin_id', (request, response) => {
   const addAddress = async() => {
  const {admin_id} = request.params
    const{country, state, district, city,area,postal_code}=request.body
  
    const statement = `
      insert into address
        (country, state, district, city,area,postal_code,admin_id)
      values 
        ('${country}', '${state}', '${district}', '${city}','${area}','${postal_code}','${admin_id}')
    `

    const connection = await db.openConnection2()

    const [address] = await connection.query(statement)
    for(let add of address) {
      const [updateAdmin] = await connection.query(
          `update admin_details a, address b, INNER JOIN a ON a.admin_id = b.admin_id set a.add_id = b.add_id `
      )
    }
    connection.end()
    response.send(utils.createResult(null, rows))

    }
    addAddress()
  
  })






module.exports=router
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
// router.post('/add_customer', (request, response) => {
//     // async function is needed to use await inside it
//     const signUp = async () => {
//     const {first_name, last_name, email, password, mobile_no,country, state, district, city, area, postal_code} = request.body
//     const crypto_password = cryptojs.MD5(password)
//     const connection = await db.openConnection2()

//     const statement = `
//     INSERT INTO 
//     customer_details (first_name, last_name, email, password, mobile_no)
//     VALUES
//     ('${first_name}', '${last_name}', '${email}', '${crypto_password}', '${mobile_no}')
//     `

//     const [customers] = await connection.query(statement)

//         const [address] = await connection.query(
//             `
//             INSERT INTO address
//             (country, state, district, city,area,postal_code)
//             VALUES 
//             ('${country}', '${state}', '${district}', '${city}','${area}',${postal_code})
//             `
//         )

//         customers['address'] = address
    
//         connection.end()
//         response.send(utils.createResult(null, address))
//     }
//     signUp()
// })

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

module.exports=router
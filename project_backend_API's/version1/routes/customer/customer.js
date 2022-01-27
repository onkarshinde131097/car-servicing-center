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
router.post('/add_customer', (request, response) => {
    // async function is needed to use await inside it
    const signUp = async () => {
    const {first_name, last_name, email, password, mobile_no,country, state, district, city, area, postal_code} = request.body
    const crypto_password = cryptojs.MD5(password)
    const connection = await db.openConnection2()

    const statement = `
    INSERT INTO 
    customer_details (first_name, last_name, email, password, mobile_no)
    VALUES
    ('${first_name}', '${last_name}', '${email}', '${crypto_password}', '${mobile_no}')
    `

    const [customers] = await connection.query(statement)

        const [address] = await connection.query(
            `
            INSERT INTO address
            (country, state, district, city,area,postal_code)
            VALUES 
            ('${country}', '${state}', '${district}', '${city}','${area}',${postal_code})
            `
        )

        customers['address'] = address
    
        connection.end()
        response.send(utils.createResult(null, address))
    }
    signUp()
})

//customer sign_in
router.post('/', (request, response) => {
    const { email, password } = request.body
    const crypto_password = cryptojs.MD5(password)
    
    const statement = `
    select 
    customer_id, first_name, last_name, email, mobile_no 
    from 
    customer_details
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
const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../db')
const utils = require('../util')
const cryptojs = require('crypto-js')
const router = express.Router()

/* 
CREATE TABLE worker_details
(
worker_id integer primary key auto_increment,
add_id integer,
dept_id integer,
profile_photo varchar(512),
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
documents varchar(512)
);
*/

router.post('/add_worker', (request, response) => {
    const {first_name, last_name, email, password, mobile_no} = request.body
    const crypto_password = cryptojs.MD5(password)

    const statement = `
    INSERT INTO worker_details (first_name, last_name, email, password, mobile_no)
    VALUES('${first_name}', '${last_name}', '${email}', '${crypto_password}', '${mobile_no}')`

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

module.exports = router
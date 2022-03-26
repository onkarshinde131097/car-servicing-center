const express = require('express')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

// onkar 
// P_done
// customer add new inquery 
router.post("/C_addnewinquiry/:customer_id",(request,response) => {
    const { customer_id } = request.params
    const { inquiry_data } = request.body
    const connection = db.openConnection()

    const statement =
    `
    insert into
    inquiry_details(customer_id,inquiry_data)
    values
    (${customer_id},'${inquiry_data}')
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar 
// P_done
// customer update exhisting inquiry by customer_id & inquiry_id
router.put("/C_updateinquiry/:inquiry_id",(request,response) => {
    const { inquiry_id } = request.params
    const { inquiry_data } = request.body
    const connection = db.openConnection()

    const statement =
    `
    update
    inquiry_details
    set
    inquiry_data = '${inquiry_data}'
    where
    inquiry_id = ${inquiry_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar 
// P_done
// list of exhisting inquiries find by customer_id
router.get("/C_getallinquiries/:customer_id",(request,response) => {
    const { customer_id } = request.params

    const connection = db.openConnection()

    const statement =
    `
    select 
    * 
    from
    inquiry_details id
    INNER JOIN customer_details cd
    ON cd.customer_id = id.customer_id
    where
    id.customer_id = ${customer_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar 
// P_done
router.get("/C_getallinquiriesbyid/:inquiry_id",(request,response) => {
    const { inquiry_id } = request.params
    const connection = db.openConnection()

    const statement =
    `
    select 
    * 
    from
    inquiry_details id
    INNER JOIN customer_details cd
    ON cd.customer_id = id.customer_id
    where
    id.inquiry_id = ${inquiry_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result[0]))
    })
})

// onkar 
// P_done
// customer or admin delete exhisting inquiry by customer_id & inquiry_id
router.delete("/deleteinquiry",(request,response) => {
    const { customer_id, inquiry_id } = request.body

    const connection = db.openConnection()

    const statement =
    `
    delete
    from
    inquiry_details
    where
    customer_id = ${customer_id}
    and
    inquiry_id = ${inquiry_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// karan
// Delete Inquiry > completed
router.delete('/A_deleteinquiry/:inquiry_id', (request, response) => {
const { inquiry_id } = request.params
const connection = db.openConnection()

const statement = `
delete 
from 
inquiry_details 
where 
inquiry_id = ${inquiry_id}
`
connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
})

// onkar => modified
// P_done
//All Inquiries > completed
router.get('/A_allinquiries', (request, response) => {
const connection = db.openConnection()

    const statement = 
    `
    select 
    *
    from
    inquiry_details id
    INNER JOIN customer_details cd
    ON cd.customer_id = id.customer_id
    order by id.customer_id
    `
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// onkar 
// P_done
// Comment By Admin > completed
router.put('/A_comment/:inquiry_id', (request, response) => {
const { inquiry_id } = request.params
const { organizational_comment } = request.body
const connection = db.openConnection()

const statement = `
update 
inquiry_details 
SET 
organisational_comment = '${organizational_comment}' 
where 
inquiry_id = ${inquiry_id};
`
    connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
})

// onkar 
// P_done
router.get('/I_allinquiriesids/:customer_id', (request, response) => {
    const { customer_id } = request.params
    const connection = db.openConnection()
    
    const statement = 
    `
    select 
    inquiry_id
    from
    inquiry_details
    where
    customer_id = ${customer_id}
    order by inquiry_id
    `
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

module.exports = router
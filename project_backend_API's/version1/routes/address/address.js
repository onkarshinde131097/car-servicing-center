const express = require('express')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

// // Staff add profile address 
// router.put('/S_addaddress', (request, response) => {
//   const {staff_id, country, state, district, city, area, postal_code, house_no } = request.body
//   const connection = await db.openConnection2()

//   const statement = 
//   `
//   update
//   administrator
//   set
//   country = '${country}', 
//   state = '${state}', 
//   district = '${district}', 
//   city = '${city}', 
//   area = '${area}', 
//   house_no = ${house_no},
//   postal_code = ${postal_code}
//   where
//   staff_id = ${staff_id}
//   `
//   connection.query(statement,(error,result) => {
//     connection.end()
//     response.send(utils.createResult(error,result))
//   })
// })

// // customer add profile address 
// router.post('/C_addprofileaddress', (request, response) => {
//     // async function is needed to use await inside it
//     const address = async () => {
//     const {customer_id, country, state, district, city, area, postal_code, house_no } = request.body
//     const connection = await db.openConnection2()

//     const statement = 
//     `
//     INSERT INTO 
//     address( customer_id, country, state, district, city, area, postal_code,house_no)
//     VALUES
//     (${customer_id},'${country}','${state}','${district}','${city}','${area}',${postal_code},${house_no})
//     `

//     const [address] = await connection.query(statement)

//       const [customers] = await connection.query(
//       `
//       update customer_details set add_id = 
//       (select add_id from address where customer_id = ${customer_id}) where customer_id = ${customer_id}
//       `
//       )

//       customers['customers'] = address

//       connection.end()
//       response.send(utils.createResult(null, customers))
//     }
//     address()
// })

// // customer add Pick_up address 
// router.post('/C_addpickupaddress', (request, response) => {
//   // async function is needed to use await inside it
//   const address = async () => {
//   const {customer_id, country, state, district, city, area, postal_code } = request.body
//   const connection = await db.openConnection2()

//   const statement = 
//   `
//   INSERT INTO 
//   address( customer_id, country, state, district, city, area, postal_code, status, house_no)
//   VALUES
//   (${customer_id},'${country}','${state}','${district}','${city}','${area}',${postal_code},'pick_up',null)
//   `

//   const [address] = await connection.query(statement)

//     const [customers] = await connection.query(
//     `
//     update customer_details set add_id = 
//     (select add_id from address where customer_id = ${customer_id} and status = 'pick_up') where customer_id = ${customer_id}
//     `
//     )

//     customers['customers'] = address

//     connection.end()
//     response.send(utils.createResult(null, customers))
//   }
//   address()
// })

// // customer add drop address 
// router.post('/C_adddropaddress', (request, response) => {
//   // async function is needed to use await inside it
//   const address = async () => {
//   const {customer_id, country, state, district, city, area, postal_code } = request.body
//   const connection = await db.openConnection2()

//   const statement = 
//   `
//   INSERT INTO 
//   address( customer_id, country, state, district, city, area, postal_code, status, house_no)
//   VALUES
//   (${customer_id},'${country}','${state}','${district}','${city}','${area}',${postal_code},'drop',null)
//   `

//   const [address] = await connection.query(statement)

//     const [customers] = await connection.query(
//     `
//     update customer_details set add_id = 
//     (select add_id from address where customer_id = ${customer_id} and status = 'drop') where customer_id = ${customer_id}
//     `
//     )

//     customers['customers'] = address

//     connection.end()
//     response.send(utils.createResult(null, customers))
//   }
//   address()
// })

// // update customer profile address
// router.put('/c_uprofileaddress',(response,request) => {
//   const { customer_id, country, state, district, city, area, postal_code, house_no } = request.body
//   const connection = db.openConnection()

//   const statement = 
//   `
//   update
//   address
//   set
//   country = '${country}',
//   state = '${state}',
//   district = '${district}',
//   city = '${city}',
//   area = '${area}',
//   postal_code = ${postal_code},
//   house_no = ${house_no}
//   where 
//   customer_id = ${customer_id}
//   and
//   status = 'profile'
//   `

//   connection.query(statement,(error,result)=>{
//     connection.end()
//     response.send(utils.createResult(error,result))
//   })
// })

// // update customer profile address
// router.put('/c_uprofileaddress',(response,request) => {
//   const { customer_id, country, state, district, city, area, postal_code, house_no } = request.body
//   const connection = db.openConnection()

//   const statement = 
//   `
//   update
//   address
//   set
//   country = '${country}',
//   state = '${state}',
//   district = '${district}',
//   city = '${city}',
//   area = '${area}',
//   postal_code = ${postal_code},
//   house_no = ${house_no}
//   where 
//   customer_id = ${customer_id}
//   and
//   status = 'pick_up'
//   `

//   connection.query(statement,(error,result)=>{
//     connection.end()
//     response.send(utils.createResult(error,result))
//   })
// })

module.exports=router
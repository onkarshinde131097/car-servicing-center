const express = require('express')
const db = require('../../db')
const utils = require('../../util')
const cryptojs = require('crypto-js')
const jwt = require('jsonwebtoken')
const config = require('../../config')

// OTP generator
function between(min, max) {  
  return Math.floor(
    Math.random() * (max - min) + min
  )
}

// use strict
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service : 'gmail',
  auth : {
    user: 'vehicleservicecenter.dac2022@gmail.com',
    pass : 'vsc@dac2022'
  }
})

const router = express.Router()

// customer sign_up with validation
router.post('/C_signup',(request, response) => {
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
        if(error)
        {
          connection.end()
          response.send(utils.createResult(error))
        }
        else
        {
          const mailOptions = {
            from : 'onkar131097@gmail.com',
            to : request.body.email,
            subject : 'Successfully Signed up to vehicle service center...',
            text : `hello ${first_name},
            You have successfully Signed uyp to our application.
            Here you have beautiful experienced user friendly UI to work with. 
            Just enjoy the servises which you want,
            have a nice day..!!`
          }

          transporter.sendMail(mailOptions,(error,info) => {
            if(error)
            {
              console.log(error);
            }
            else
            {
              console.log(`Email sent: ` + info.response);
            }
          })

          connection.end()
          response.send(utils.createResult(result))
        }
    })
})

// customer sign_in with validation
router.post('/C_signin',(request, response) => {
  const { email, password } = request.body
  const crypto_password = cryptojs.MD5(password)
  const connection = db.openConnection()

  const statement = 
  `
  select 
  customer_id, 
  first_name, 
  last_name, 
  email, 
  mobile_no,
  (select add_id from customer_address where customer_id = (select customer_id from customer_details where email = '${email}') and status = 'profile') add_id
  from customer_details 
  where 
  email = '${email}' 
  and 
  password = '${crypto_password}'
  `

  connection.query(statement, (error, users) => {
    if (error) {
      response.send(utils.createResult(error))
    } else if (users.length == 0) {
      response.send(utils.createError('user does not exist'))
    } else {
      const user = users[0]
      const token = jwt.sign(
        {
          id: user.customer_id,
          name: user.first_name + ' ' + user.last_name,
          email: user.email,
        },
        config.secret,
        {
          expiresIn: "1h",
        }
      )

      const number = between(1000,9999)

      const mailOptions = {
        from : 'vehicleservicecenter.dac2022@gmail.com',
        to : `${request.body.email} , vehicleservicecenter.dac2022@gmail.com`,
        subject : 'Successfully Signed up to vehicle service center...',
        text : `hello ${user.first_name},
        You have successfully Signed in to our application.
        Here you have beautiful experienced user friendly UI to work with. 
        Just enjoy the servises which you want,
        have a nice day..!!
        
        (Note : Please use below credentials e.g. OTP at the time of sign in to get access to the application)
        OTP : ${number}`
      }
    
      transporter.sendMail(mailOptions,(error,info) => {
        if(error)
        {
          console.log(error);
        }
        else
        {
          console.log(`Email sent: ` + info.response);
        }
      })

      response.send(
        utils.createSuccess({
          token,
          user,
          number
        })
      )
    }
  })
})

// onkar > modified
// customer update details with validation
router.put('/C_updatedetails/:customer_id',(request, response) => {
  const { firstname, lastname, mobileno, email } = request.body
  const { customer_id } = request.params
  console.log(request.body);
  const connection = db.openConnection()
  
  const checkstatement = 
  `
  select * from customer_details where customer_id = '${customer_id}'
  `
  
  connection.query(checkstatement, (error, result) => {
    if(error)
    {
      connection.end()
      response.send(utils.createResult(error))
    }
    else
    {
      if(result.length != 0)
      {
        const statement = 
        `
        update
        customer_details
        set
        first_name = '${firstname}',
        last_name = '${lastname}',
        email = '${email}',
        mobile_no = '${mobileno}'
        where
        customer_id = ${customer_id}
        `
  
        connection.query(statement, (error, users) => {
          connection.end()
          response.send(utils.createResult(error,users))
        })
      }
      else
      {
        response.send("You are not signed up yet...")
      }
    }
  })
})

// customer update password with validation 
router.put('/C_updatepassword',(request, response) => {
  const { customer_id,password } = request.body
  const crypto_password = cryptojs.MD5(password)
  const connection = db.openConnection()
  
  const oldPassword = 
  `
  select password from customer_details where password = '${crypto_password}'
  `
  if(oldPassword != crypto_password)
  {
    const statement = 
    `
    update
    customer_details
    set
    password = '${crypto_password}'
    where
    customer_id = ${customer_id}
    `
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error,result))
    })
  }
  else
  {
    connection.end()
    response.send("You are entering Old password again, please enter passowrd different than Old password")
  }
})

// view all customers
router.get('/C_getallcustomerlist', (request, response) => {
  const connection = db.openConnection()

  const statement = `
    select 
    *
    from 
    customer_details
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// view perticular customer
router.get('/C_getalldetailsperticular/:customer_id', (request, response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement = `
    select 
    first_name, last_name, email, mobile_no, profile_photo, customer_id, createdTimestamp
    from 
    customer_details
    where 
    customer_id = ${customer_id}
  `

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

// Delete Customer
// unit_test => onkar
router.delete('/C_deletedetails/:customer_id', (request, response) => {
  const { customer_id} = request.params
  const connection = db.openConnection()

  // const statement = `
  //   delete from 
  //   customer_details
  //   where
  //   customer_id = ${customer_id} 
  // `
  if(!customer_id)
  {
    response.send('error')
  }
  response.send('success')
})

// karan => onkar modified
// Add/Update Customer address as per status
router.post('/C_addcustomerprofileupdateaddress/:customer_id',(request, response) => {
  const connection = db.openConnection()
  const { country, State, district, city, area, houseNo, postalCode } = request.body
  const{ customer_id } = request.params
  const customer = 
  `
  select
  *
  from 
  customer_address
  where
  customer_id = '${customer_id}'
  and
  status= 'profile'
  `
  connection.query(customer,(error,result) => {
    if(result.length == 0)
    {
      const statement = 
      `
      INSERT INTO
      customer_address (customer_id,country, state, district, city, area ,house_no, postal_code,status)
      VALUES
      ('${customer_id}','${country}', '${State}', '${district}', '${city}', '${area}', '${houseNo}', '${postalCode}', 'profile')
      `

      connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
      })
    }
    else
    {
      const statement = 
      `
      update 
      customer_address 
      set 
      country = '${country}', 
      state = '${State}', 
      district = '${district}' , 
      city = '${city}', 
      area = '${area}',
      house_no = '${houseNo}',
      postal_code = '${postalCode}'
      where
      customer_id = '${customer_id}'
      and
      status= 'profile'
      `
    
      connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
      })
    }
  })
})

// karan
router.get('/C_viewcustomeralladresses/:customer_id',(request, response) => {
   const{customer_id} =request.params
   const connection = db.openConnection()
   
   const statement = 
   `
   select
   *
   from 
   customer_address
   where
   customer_id = '${customer_id}'
   `

   connection.query(statement,(error,result) => {
     connection.end()
     response.send(utils.createResult(error,result))
   })
})
 
// onkar
// P_done
// customers profile address
router.get('/C_viewcustomerprofileadresse/:customer_id',(request, response) => {
  const{ customer_id } = request.params
  const connection = db.openConnection()
  
  const statement = 
  `
  select
  *
  from 
  customer_address
  where
  customer_id = '${customer_id}'
  and
  status = 'profile'
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result[0]))
  })
})

// // Add/Update customer pick-up-address 
//  router.post('/C_add-customer-pickup-address',(request, response) => {
//    //const {customer_id } =sessionStorage.getItem['customer_id']
//    const { country, state, district, city, area ,house_no,postal_code} = request.body
//    const{customer_id} =request.body
//    const customer = 
//    `
//    select
//    country
//    from 
//    customer_address
//    where
//    customer_id = ${customer_id}
//    and
//    status= 'pick_up'
//    `
//     if(customer.length == 0){
//    const statement = 
//    `
//    INSERT INTO 
//    customer_address (customer_id,country, state, district, city, area ,house_no,postal_code,status)
//    VALUES
//    ('${customer_id}','${country}', '${state}', '${district}', '${city}', '${area}', '${house_no}', '${postal_code}','pick_up')
//    `
//    const connection = db.openConnection()
//      connection.query(statement, (error, result) => {
//        connection.end()
//        response.send(utils.createResult(error, result))
//    })
        
 
//  }
//    else {
 
//      const statement = 
//    `
//    update 
//    customer_address 
//    set 
//    country = '${country}', 
//    state = '${state}', 
//    district = '${district}' , 
//    city = '${city}', 
//    area = '${area}',
//    house_no = '${house_no}',
//    postal_code = '${postal_code}'
//    where
//    customer_id = '${customer_id}'
//    and
//    status= 'pick-up'
//    `
//    const connection = db.openConnection()
//      connection.query(statement, (error, result) => {
//        connection.end()
//        response.send(utils.createResult(error, result))
//    })
//    }
 
// })
 
// // Add/update customer drop-address 
//  router.post('/C_add-customer-drop-address',(request, response) => {
//    //const {customer_id } =sessionStorage.getItem['customer_id']
//    const { country, state, district, city, area ,house_no,postal_code} = request.body
//    const{customer_id} =request.body
 
//    const customer = 
//    `
//    select
//    *
//    from 
//    customer_address
//    where
//    customer_id = '${customer_id}'
//    and
//    status= 'drop'
//    `
//     if(customer == null)
//     {
//        const statement = 
//        `
//        INSERT INTO 
//        customer_address (customer_id,country, state, district, city, area ,house_no,postal_code,status)
//        VALUES
//        ('${customer_id}','${country}', '${state}', '${district}', '${city}', '${area}', '${house_no}', '${postal_code}','drop')
//        `
//        const connection = db.openConnection()
//        connection.query(statement, (error, result) => {
//          connection.end()
//          response.send(utils.createResult(error, result))
//      })
//    }
//    else 
//    {
//      const statement = 
//        `
//        update 
//        customer_address 
//        set 
//        country = '${country}', 
//        state = '${state}', 
//        district = '${district}' , 
//        city = '${city}', 
//        area = '${area}',
//        house_no = '${house_no}',
//        postal_code = '${postal_code}'
//        where
//        customer_id = '${customer_id}'
//        and
//        status= 'drop'
//        `
 
//        const connection = db.openConnection()
//        connection.query(statement, (error, result) => {
//          connection.end()
//          response.send(utils.createResult(error, result))
//      })
//    }
// })

// onkar
// P_done
// address_status taken from client
router.post('/C_addvehicleaddress/:customer_id',(request, response) => {
  const { customer_id } = request.params
  const { country, state, district, city, area ,house_no,postal_code,status } = request.body
  const connection = db.openConnection()
  const customer = 
  `
  select
  *
  from 
  customer_address
  where
  customer_id = '${customer_id}'
  and
  status = '${status}'
  `

  connection.query(customer, (error, result) => {
    if(error)
    {
      connection.end()
      response.send(utils.createResult(error))
    }
    else if(result.length == 0)
    {
        const statement = 
        `
        INSERT INTO 
        customer_address (customer_id,country, state, district, city, area ,house_no,postal_code,status)
        VALUES
        (${customer_id},'${country}', '${state}', '${district}', '${city}', '${area}', ${house_no}, ${postal_code},'${status}')
        `

        connection.query(statement, (error, result) => {
          connection.end()
          response.send(utils.createResult(error, result))
      })
    }
    else 
    {
      const statement = 
        `
        update 
        customer_address 
        set 
        country = '${country}', 
        state = '${state}', 
        district = '${district}' , 
        city = '${city}', 
        area = '${area}',
        house_no = ${house_no},
        postal_code = ${postal_code}
        where
        customer_id = ${customer_id}
        and
        status= '${status}'
        `
        connection.query(statement, (error, result) => {
          connection.end()
          response.send(utils.createResult(error, result))
      })
    }
  })
})
 
// delete Customer Address
 router.delete('/C_delete-customer-profile-address',(request, response) => {
   //const {customer_id } =sessionStorage.getItem['customer_id']
   const{customer_id} =request.body
 
   const statement = 
   `
   delete
   from 
   customer_address 
   where
   customer_id = ${customer_id}
   and 
   status = 'profile'
   `
   const connection = db.openConnection()
     connection.query(statement, (error, result) => {
       connection.end()
       response.send(utils.createResult(error, result))
   })
})
 
// delete Customer pick-up Address 
 router.delete('/C_delete-customer-pickup-address',(request, response) => {
   //const {customer_id } = sessionStorage.getItem['customer_id']
   const{customer_id} =request.body
 
   const statement = 
   `
   delete
   from 
   customer_address 
   where
   customer_id = ${customer_id}
   and 
   status = 'pick_up'
   `
   const connection = db.openConnection()
     connection.query(statement, (error, result) => {
       connection.end()
       response.send(utils.createResult(error, result))
   })
})
 
// delete Customer drop Address
 router.delete('/C_delete-customer-drop-address',(request, response) => {
 //  const {customer_id } =sessionStorage.getItem['customer_id']
 const{customer_id} =request.body  
 
   const statement = 
   `
   delete
   from 
   customer_address 
   where
   customer_id = ${customer_id}
   and 
   status = 'drop'
   `
   const connection = db.openConnection()
     connection.query(statement, (error, result) => {
       connection.end()
       response.send(utils.createResult(error, result))
   })
})

// onkar
// P_done
// feedbacks count
router.get('/C_feedbackcountes',(request,response) => {
  const connection = db.openConnection()

  const statement = 
  `
  select
  COUNT(feedback_id) feedback_count
  from
  feedback_details
  `

  connection.query(statement,(error,result) => {
    if (error) {
      response.send(utils.createResult(error))
    } else if (result.length == 0) {
      // there is no user matching the criteria
      response.send(utils.createResult('user not found'))
    } else {
      const count = result[0]
      response.send(utils.createResult(null, count))
    }
  })
})

// onkar
// P_done
// positive feedbacks count
router.get('/C_positivefeedbackcountes',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select 
  COUNT(feedback_id) positive_feedback_count 
  from feedback_details 
  where 
  rating >= 3
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// negative feedbacks count
router.get('/C_negativefeedbackcountes',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select 
  COUNT(feedback_id) negative_feedback_count 
  from feedback_details 
  where 
  rating < 3
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// payment_process upadate to paid
router.put('/C_paymentprocess/:invoice_no',(request,response) => {
  const { invoice_no } = request.params
  const connection = db.openConnection()

  const statement =
  `
  update
  payment_details
  set
  status = 'paid'
  where
  invoice_no = ${invoice_no}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

module.exports=router

// Update Customer Address
// router.put('/C_updatecustomeraddress',(request, response) => {
//   const {customer_id } =sessionStorage.getItem['customer_id']
//   const { country, state, district, city, area ,house_no,postal_code} = request.body
  
//   const statement = 
//   `
//   update 
//   customer_address 
//   set 
//   country = '${country}', 
//   state = '${state}', 
//   district = '${district}' , 
//   city = '${city}', 
//   area = '${area}',
//   house_no = '${house_no}',
//   postal_code = '${postal_code}'
//   where
//   customer_id = '${customer_id}'
//   `
//   const connection = db.openConnection()
//     connection.query(statement, (error, result) => {
//       connection.end()
//       response.send(utils.createResult(error, result))
//   })
//})


const express = require('express')
const cors = require('cors')
const adminRouter=require('./routes/admin')
const vehicleRouter = require('./routes/vehicle')
const addressRouter=require('./routes/address')
const customerRouter = require('./routes/customer')
const workerRouter = require('./routes/worker')
const departmentRouter = require('./routes/department')
const app = express()

// enable CORS (Cross Origin Resource Sharing)
// needed for client to call the apis from different url
app.use(cors('*'))

// add the json parser to parse the json data sent through
// the request body
app.use(express.json())

app.use('/admin',adminRouter)

app.use('/address',addressRouter)

app.use('/vehicle',vehicleRouter)

app.use('/customer', customerRouter)

app.use('/worker', workerRouter )

app.use('/department', departmentRouter)

app.listen(4000, () => {
    console.log(`server started on port 4000`)
})



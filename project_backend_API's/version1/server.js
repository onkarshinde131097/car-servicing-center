const express = require('express')
const cors = require('cors')
const adminRouter=require('./routes/admin')
const addressRouter=require('./routes/address')
const app = express()

// enable CORS (Cross Origin Resource Sharing)
// needed for client to call the apis from different url
app.use(cors('*'))

// add the json parser to parse the json data sent through
// the request body
app.use(express.json())

app.use('/admin',adminRouter)

app.use('/address',addressRouter)

app.listen(4000, () => {
    console.log(`server started on port 4000`)
})



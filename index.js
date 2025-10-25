const express=require('express')
const cors=require('cors')
require('dotenv').config()
require('./DB/dbconnection')
const route=require('./Router/route')
const pfserver=express()
pfserver.use(cors())
pfserver.use(express.json())
pfserver.use(route)

PORT=process.env.PORT||3000
pfserver.listen(PORT,()=>{
    console.log(`PORT RUNN AT SERVER ${PORT}`);
    

})
pfserver.get('/',(req,res)=>{
    res.status(200).send(`port run at the server 3000 `)

})



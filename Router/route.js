const express=require('express')
const userconnection=require('../Controller/usercontroller')
const route=express.Router()

route.post('/addemployee',userconnection.addemployee)
route.get('/getemployee',userconnection.getemployee)
route.delete('/deleteemployee/:pid',userconnection.deleteemployee)
route.put('/updateemployee/:pid',userconnection.updateemployee)






module.exports=route
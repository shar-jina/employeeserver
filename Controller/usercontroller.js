const users=require('../Model/usermodel')

exports.addemployee=async(req,res)=>{
    const{name,email,position,department,salary}=req.body
    try{
        const existinguser= await users.findOne({email})
        if(existinguser){
            res.status(406).json("user alreedy added")
        }
        else{
            const adddetails=new users({name,email,position,department,salary})
            await adddetails.save()
            res.status(200).json(adddetails)
        }

    }
    catch(err){
        res.result(401).json(err)

    }

}
exports.getemployee=async(req,res)=>{
    try{
        const getdetails=await users.find()
        res.status(200).json(getdetails)

        

    }
     catch(err){
        res.result(401).json(err)

    }
}
exports.deleteemployee=async(req,res)=>{
    const{pid}=req.params
    try{
        const deletedetails=await users.findByIdAndDelete({_id:pid})
        res.status(200).json(deletedetails)

    }
    catch(err){
        res.result(401).json(err)



    }
}
exports.updateemployee=async(req,res)=>{
    const{name,email,position,department,salary}=req.body
    const{pid}=req.params
    try{
        const updatedetails=await users.findByIdAndUpdate({_id:pid},{name,email,position,department,salary},{new:true})
        res.status(200).json(updatedetails)

    }
    catch(err){
        res.result(401).json(err)



    }
}


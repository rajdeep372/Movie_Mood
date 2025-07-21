const registeruser=async(req,res)=>{
    const data={
        name:req.query.username,
        email:req.query.email,
        phone_number:req.query.number,
        password:req.query.password,
        c_pass:req.query.c_pass
    }

if(data.c_pass==data.password){
    res.status(200).json({message:"user Registered Sucessfully",data:data});
}else{
    res.status(400).json("password and confirm password is not same");
}
}

module.exports={registerUser}
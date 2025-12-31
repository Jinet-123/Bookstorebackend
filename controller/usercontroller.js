const users = require("../db/model/usermodel");
const jwt = require('jsonwebtoken')

exports.registercontroller = async (req,res)=>{
    console.log("inside reg controller");
    // console.log(req);
    const {username,password,email} = req.body
    console.log(username,password,email);

    //logic 
            // register
    try{
        const existinguser = await users.findOne({email})
        if(existinguser){
            res.status(404).json(`user existed..add new one`)
        }else{
            const newuser = new users({
                username,
                email,
                password
            })
            await newuser.save()
            res.status(200).json(newuser)
        }
    }catch (error) {
            res.status(500).json(error)
    }

}
    
    // login
    exports.logincontroller = async (req,res) =>{
        console.log(`inside login controller`);
        const {password,email} = req.body
        console.log(password,email);
        
        try {
            const existinguser = await users.findOne({email})
            if(existinguser){
                if(existinguser.password == password){
                    const token = jwt.sign({usermail : existinguser.email,role :existinguser.role},process.env.JWTsecretkey)
                    res.status(200).json({existinguser,token})
                }else{
                    res.status(401).json(`invalid credentials`)
                }
            }else{
                res.status(404).json(`user not found ... please register`)
            }
        }catch (error) {
            res.status(500).json(error)
        }
        
    }

    
    // res.status(200).send("reg request received")

    // edit profile
    exports.updateuserprofilecontroller = async (req,res) =>{
        console.log(`inside update user profile controller`);
        //get data
        const {username,password,bio,role,profile} = req.body
        const email = req.payload
        console.log(username,password,bio,role);
        

        const uploadprofile = req.file ? req.file.filename : profile
        console.log(uploadprofile);
        

        try {

            const updateuser = await users.findOneAndUpdate({email},{username,email,password,profile : uploadprofile,bio,role},{new : true})
            res.status(200).json(updateuser)
            
        } catch (error) {
             res.status(500).json(error)
        }

        
    }

    //get all users
    exports.getallusersinadmincontroller = async (req,res) =>{
        const usermail = req.payload
        try {
            const allusers = await users.find({email : {$ne : usermail}})  // get usermails except admin
            res.status(200).json(allusers);
            
        } catch (error) {
            res.status(500).json(error)
        }
    }

    //update admin profile
    exports.updateadminprofilecontroller = async (req,res) =>{
        console.log(`inside update admin profile controller`);
        //get data
        const {username,password,profile} = req.body
        const email = req.payload
        const role = req.role
        console.log(username,password,role);
        

        const uploadprofile = req.file ? req.file.filename : profile
        console.log(uploadprofile);
        

        try {

            const updateadmin = await users.findOneAndUpdate({email},{username,email,password,profile : uploadprofile,role},{new : true})
            res.status(200).json(updateadmin)
            
        } catch (error) {
             res.status(500).json(error)
        }

        
    }

    //google login
    exports.googlelogincontroller = async (req,res) =>{
        console.log(`inside google login controller`);
        const {password,email,username,profile} = req.body
        console.log(password,email,username,profile);
        
        try {
            const existinguser = await users.findOne({email})
            if(existinguser){
                    const token = jwt.sign({usermail : existinguser.email,role :existinguser.role},process.env.JWTsecretkey)
                    res.status(200).json({existinguser,token})
                
                
            }else{
                const newuser = new users({
                    username,email,password,profile
                })
                await newuser.save()
                const token = jwt.sign({usermail : newuser.email,role :newuser.role},process.env.JWTsecretkey)
                    res.status(200).json({existinguser : newuser,token})

            }
        }catch (error) {
            res.status(500).json(error)
        }
        
    }

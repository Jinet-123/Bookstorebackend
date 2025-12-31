const express = require("express")
const { registercontroller, logincontroller, updateuserprofilecontroller, getallusersinadmincontroller, updateadminprofilecontroller, googlelogincontroller } = require("./controller/usercontroller")
const { addbookcontroller, gethomebookscontroller, getallbookscontroller, getabookcontroller, getuserbookscontroller, deleteuseraddedbookcontroller, getuserboughthistorycontroller, getallbooksforadmincontroller, updatebookstatuscontroller, makebookpaymentcontroller } = require("./controller/bookcontroller")
const jwtmiddleware = require("./db/model/middlewares/jwtmiddleware")
const multerconfig = require("./db/model/middlewares/imgmultermiddleware")
const adminjwtmiddleware = require("./db/model/middlewares/adminjwtmiddleware")

const router = express.Router()

//register
router.post("/register", registercontroller)

//login
router.post("/login",logincontroller)

//get home books
router.get("/homebooks",gethomebookscontroller)

//addbook
router.post("/addbook",jwtmiddleware ,multerconfig.array("uploadimages",3), addbookcontroller)

//get all books
router.get("/allbooks",jwtmiddleware,getallbookscontroller)

//get a book 
router.get("/view-books/:id",jwtmiddleware,getabookcontroller)

//get user added books
router.get("/userbooks",jwtmiddleware,getuserbookscontroller)

// delete user added books
router.delete("/deletebook/:id",deleteuseraddedbookcontroller)

//bought book history
router.get("/getboughthistory",jwtmiddleware,getuserboughthistorycontroller)

//update user profile
router.put("/updateuserprofile",jwtmiddleware,multerconfig.single("profile"),updateuserprofilecontroller)

///////////////////admin /////////////////////////

//get all books in admin
router.get("/getallbooksinadmin",getallbooksforadmincontroller)

//update statusof book as approved
router.put("/updatebookstatus/:id",updatebookstatuscontroller)

//get all users in admin
router.get("/getallusersinadmin",adminjwtmiddleware,getallusersinadmincontroller)

//update admin profile
router.put("/updateadminprofile",adminjwtmiddleware,multerconfig.single("profile"),updateadminprofilecontroller)

//google login
router.post("/googlelogin",googlelogincontroller)

//.....................payment .................
router.put("/payment",jwtmiddleware,makebookpaymentcontroller)

module.exports =router
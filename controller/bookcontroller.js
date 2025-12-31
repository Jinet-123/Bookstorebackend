const books = require("../db/model/bookmodel");
const stripe = require('stripe')(process.env.STRIPESECRETKEY);

exports.addbookcontroller = async (req, res) => {
        console.log(`inside addbook controller`);
        const { title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category } = req.body
        console.log(title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category);


        // console.log(req.files);

        var uploadimages = []
        req.files.map((item) => uploadimages.push(item.filename))
        console.log(uploadimages);
        const usermail = req.payload
        console.log(usermail);

        try {
                const existingbook = await books.findOne({ title, usermail })
                if (existingbook) {
                        res.status(401).json("you already added this")
                } else {
                        const newbook = new books({
                                title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category, uploadimages, usermail

                        })
                        await newbook.save()
                        res.status(200).json(newbook)
                }
        } catch (error) {
                res.status(500).json(error)
        }

}

//get home books
exports.gethomebookscontroller = async (req, res) => {
        console.log(`inside homebook controller`);
        try {
                const homebooks = await books.find().sort({ _id: -1 }).limit(4)
                res.status(200).json(homebooks)
        } catch (error) {
                res.status(500).json(error)

        }

}

// get all books
exports.getallbookscontroller = async (req, res) => {
        console.log(`inside all books controller`);
        const searchkey = req.query.search

        const usermail = req.payload

        const query = {
                title: { $regex: searchkey, $options: "i" },    //$option : "i" for case sensitivity avoiding
                usermail: { $ne: usermail }

        }

        try {
                const allbooks = await books.find(query)
                res.status(200).json(allbooks)
        } catch (error) {
                res.status(500).json(error)

        }

}

// get a book controller(view details of a particular book)
exports.getabookcontroller = async (req, res) => {
        console.log(`get a book controller`);

        const { id } = req.params
        console.log(id);


        try {
                const book = await books.findById({ _id: id })
                res.status(200).json(book)

        } catch (error) {
                res.status(500).json(error)

        }

}

// get user add books 

exports.getuserbookscontroller = async (req, res) => {
        console.log(`inside get user added books controller`);
        const usermail = req.payload

        try {
                const userbooks = await books.find({ usermail })
                res.status(200).json(userbooks)

        } catch (error) {
                res.status(500).json(error)

        }

}

// delete user added books 

exports.deleteuseraddedbookcontroller = async (req, res) => {
        console.log(`Inside delete a book controller`);
        const { id } = req.params

        try {
                await books.findByIdAndDelete({ _id: id })
                res.status(200).json(`Book deleted successfully`)

        } catch (error) {
                res.status(500).json(error)
        }

}

// get history of purchase //boughtby
exports.getuserboughthistorycontroller = async (req, res) => {
        console.log(`inside history controller`);
        const usermail = req.payload

        try {
                const existingboughtbook = await books.find({ boughtby: usermail })
                res.status(200).json(existingboughtbook)

        } catch (error) {
                res.status(500).json(error)
        }

}

/////////////////////////////////// admin////////////////////////
//get all user added books
exports.getallbooksforadmincontroller = async (req, res) => {
        console.log(`inside all books added by users for admin controller`);

        try {
                const alladminbooks = await books.find()
                res.status(200).json(alladminbooks)

        } catch (error) {
                res.status(500).json(error)
        }

}

//update book status as approved
exports.updatebookstatuscontroller = async (req, res) => {
        console.log(`inside update book status controller`);
        const { id } = req.params

        const updatebookstatus = {
                ...req.body, status: "approved"
        }

        try {
                const updatebook = await books.findByIdAndUpdate({ _id: id }, updatebookstatus, { new: true })
                res.status(200).json(updatebook)

        } catch (error) {

                res.status(500).json(error)
        }

}

//.............................payment........................//
// make payment 
exports.makebookpaymentcontroller = async (req, res) => {
        console.log("Inside payment controller");

        const { _id, title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category, uploadimages,usermail } = req.body

        const email = req.payload
        console.log(email);
        

        try {
                console.log(`inside stripe`);
                
                const updatebookpayment = await books.findByIdAndUpdate({ _id }, { title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category, uploadimages, status: "sold", boughtby: email,usermail }, { new: true })
                console.log(updatebookpayment);

                const line_items = [{
                        price_data : {
                                currency : "usd",
                                product_data : {
                                        name : title,
                                        description : `${author} | ${publisher}`,
                                        images : [imageurl],
                                        metadata : {
                                                title, author, noofpages, imageurl, price, disprice, abstract, publisher, language, isbn, category, status: "sold", boughtby: email,usermail
                                        }
                                       
                                },
                                 unit_amount : Math.round(disprice*100)
                                
                        },
                        quantity : 1
                }]


                const session = await stripe.checkout.sessions.create({
                        payment_method_types : ["card"],
                        line_items,
                        mode: 'payment',
                        success_url: 'http://localhost:5173/paymentsuccess',
                        cancel_url : "http://localhost:5173/paymenterror",
                });
                console.log(session);
                res.status(200).json({checkoutSessionUrl : session.url })
                


        } catch (error) {
                res.status(500).json(error)
        }

}


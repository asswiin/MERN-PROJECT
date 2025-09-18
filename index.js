//import
const express = require('express')
const cors=require('cors')
require("./connection")
var empmodel=require("./models/employee")

//initialize

const app = express()

//middaware
app.use(express.json())
app.use(cors())

//api create
app.get('/',(req, res)=> {
    res.send("hello")
})

app.get("/jaseem", (req, res) => {
    res.send("jaseem shonna")
})



//add api
app.post("/add", async (req, res) => {
    try {
        await empmodel(req.body).save()
        res.send("data added")
    }
    catch (error) {
        console.log(error)
    }
})

// view api
app.get("/view", async (req, res) => {
    try {
       const value = await empmodel.find()
        res.send(value)
    }
    catch (error) {
        console.log(error)
    }
})

app.delete('/delete/:id', async(req,res)=> {
    try {
        await empmodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }
    catch (error) {
        console.log(error)
    }
})


app.put("/update/:id",async(req,res) => {
    try {
        await empmodel.findByIdAndUpdate(req.params.id,req.body)
        res.send("data updated")
    }
    catch(error) {
        console.log(error)
    }
})


app.listen(3000,()=> {
    console.log("port running at 3000")
})
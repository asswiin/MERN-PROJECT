const mongoose = require("mongoose")

var Schema = mongoose.Schema(
{
    Name: String,
    Age: Number,
    Dept: String,
    Sala:Number,
    }
)

var EmployeeModel = mongoose.model("kmctemployee", Schema)
module.exports=EmployeeModel
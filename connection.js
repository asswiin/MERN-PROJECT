const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://aswinhareesh1991:aswin123@project.zk2ex5x.mongodb.net/kmct?retryWrites=true&w=majority&appName=project")
    .then(() => console.log("connected"))
    .catch((err) => console.log(err))

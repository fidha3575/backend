const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://fathimafida:fathimafida@cluster0.k7ut8v4.mongodb.net/?appName=Cluster0")
.then(()=> {
    console.log("connected")
})
.catch((err)=>{
    console.log(err)
}); 
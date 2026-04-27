const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/testdb")
.then(function(){
console.log("Connected to MongoDB");
})
.catch(function(error){
console.log("Connection Failed");
});
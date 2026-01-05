require('dotenv').config();

console.log("Hello World");

let express = require('express');
let app = express();

let bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));

app.use("/public",express.static(__dirname + '/public'));

app.use(function(req, res, next){
  console.log(`${req.method} ${req.path} - ${req.ip}`);
  next();
});

//app.get("/", function (req, res) {
//  res.send("Hello Express");
//});

absolutePath = __dirname + '/views/index.html'
app.get("/", function (req, res) {
  res.sendFile(absolutePath);
});


//app.get("/json",function (req,res) {
//  res.json({"message": "Hello json"});
//});

app.get("/json",function (req,res) {
  let message = "Hello json";
  if (process.env.MESSAGE_STYLE === "uppercase"){
    message = message.toUpperCase();
  }
  res.json({"message": message});
});

app.get("/now",function(req, res, next){
  req.time = new Date().toString();
  next();
}, function(req, res){
  res.json({"time": req.time});
});

app.get("/:word/echo", function(req, res){
  res.json({"echo": req.params.word});
});

app
  .route("/name")
  .get((req,res)=>{
    res.json({
      "name":`${req.query.first} ${req.query.last}`
      })
    })
  .post((req, res)=>{
    res.json({
      name:req.body.first+" "+ req.body.last
    })
  });



 module.exports = app;

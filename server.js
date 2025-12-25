const express= require("express");

const cors= require("cors");
const app=express();

app.use(cors());
app.use(express.json());



app.get('/',(req, res) =>
{
    console.log('default Route');
})
app.post('/add',(req, res) =>
{
    console.log(req.body);
    res.send("added sucessfully");
})
app.listen(3000,()=>{
    console.log("server started running on port");
})
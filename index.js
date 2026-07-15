const express=require('express');
const app=express();
const port=8110;
const path=require('path');
const{v4:uuid}=require('uuid');
const methodOverride=require('method-Override');
app.use(methodOverride('_method'));

const sq= require('mysql2');
const con=sq.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'test',
   
})


app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")))

app.listen(port,()=>{
    console.log(`Listening on the port ${port} `)
})
//showing the no. of users
app.get("/",(req,res)=>{
    let q=`select count(*) from user`;
try{
    con.query(q,(err,result)=>{
    if (err) {throw err;}
    let x=result[0]["count(*)"];
    res.render("home.ejs",{x});
})
}catch(err){
    console.log(err);
}
})
//showing table
app.get("/user",(req,res)=>{
    let q=`select * from user`;
try{
    con.query(q,(err,result)=>{
    if (err) {throw err;}
    res.render("view.ejs",{result});
})
}catch(err){
    console.log(err);
}
})

app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q = "SELECT * FROM user WHERE id = ?";
try{
    con.query(q, [id], (err, result)=>{
    if (err) {throw err;}
    
    let user=result[0];
    res.render("edit.ejs",{user});
})
}catch(err){
    console.log(err);
}
})

app.patch("/user/:id",(req,res)=>{
    let {id}=req.params;
    let{password:pass,username:name}=req.body;
    let q = "SELECT * FROM user WHERE id = ?";
try{
    con.query(q, [id], (err, result)=>{
    if (err) {throw err;}
    let user=result[0];
    //authentication
    if(pass!==user.password){
    res.send("ENTERED WRONG PIN");
    }
    else{
        let q = `update user set username=? WHERE id = ?`;
try{
    con.query(q, [name,id], (err, result)=>{
    if (err) {throw err;}
    res.redirect("/user");
})
}catch(err){
    console.log(err);
}

    }
})
}catch(err){
    console.log(err);
}

})

//ading user 
app.get("/user/add",(req,res)=>{
    res.render("add.ejs");
})

app.post("/user/add",(req,res)=>{
    let{username:name,email:mail,password:pin}=req.body;
    let id=uuid();
    let q=`Insert into user (id,username,email,password) values(?,?,?,?)`;
try{
    con.query(q,[id,name,mail,pin],(err,result)=> {
    if (err) {throw err;}
    res.redirect("/user");
})
}catch(err){
    console.log(err);
}

})

//deleteing the specific record

app.delete("/user/:id",(req,res)=>{
    let {id}=req.params;
    let q=`delete from user where id = ?`;
try{
    con.query(q,[id],(err,result)=> {
    if (err) {throw err;}
    res.redirect("/user");
})
}catch(err){
    console.log(err);
}
})
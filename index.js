//================================part 1==========================================
const express = require("express")
const fs = require("node:fs");
const path=require("node:path")
const dataFile = path.join(__dirname, "users.json")

const app = express()
//helper funs
function read() {
    let read = fs.readFileSync(dataFile, {encoding:"utf-8"})    
    return JSON.parse(read)
}
function write(data) {
   let write= fs.writeFileSync(dataFile, JSON.stringify(data))
   return write    
}
app.use(express.json())
//1 post user
app.post("/users", (req,res) => {
    let users = read()
    let newUser = req.body
    if (!newUser.email) {
        return res.status(400).send({ message: "Email is required" })
    }
    for (let i = 0; i < users.length; i++){
        if (req.body.email == users[i].email) {
            return res.status(409).send({ message:"E-mail already exists"})
        }
    }
      
    users.push(newUser)
    write(users)
    
    res.status(200).send(users)
    
})
//2 patch user
app.patch("/users/:id/:age", (req, res) => {
    let users = read()
    let user = users.find((user) => user.id == req.params.id)
    
     if (!user) {
    return res.status(404).send({message:"ERROR USER NOT FOUND"})
    }  
    user.age = Number(req.params.age);
    write(users)
    res.status(200).send(user)
})
//3 delete user
app.delete("/users", (req, res) => {
    let users = read()
    let newUsers = users.filter((user) => user.id != req.body.id)
    if (users.length == newUsers.length) {
        return res.status(404).send({message:"USER NOT FOUND"})
    }
    write(newUsers)
    res.status(200).send(newUsers)
    
})
//4 get user by name
app.get("/users/getByName", (req, res) => {
    let users = read() 
    let name = req.query.name
    if (name===undefined) {
        return res.status(404).send({message:"Name is required"})
    }
    for (let i = 0; i < users.length; i++){
        if (name.toLowerCase() === users[i].name.toLowerCase()) {
        return res.status(200).send(users[i])
        }
    }
    res.status(404).send({message: "User not found"})
})
//5 get all users
app.get("/", (req, res) => {
    getData = read()
    res.send(getData)
    //OR
    //res.sendfile(dataFile)
})
//6 get user by min age
app.get("/user/filter", (req, res) => {
    let users = read()
    let minAge = Number(req.query.minAge)
    if (!minAge) {
        return res.status(400).send({message:"minAge is required"})
    }
   
    let result = []
    for (let i = 0; i < users.length; i++){
        if (minAge <= users[i].age) {
             result.push(users[i]) 
        }
    }
    res.send(result)

}) 
//7 get user by ID
app.get("/users/:id", (req, res) => {
    let users = read()
    let user = users.find((user) => user.id == req.params.id)
     if (!user) {
     res.status(404).send({message:"ERROR USER NOT FOUND"})
    }
    res.send(user)

   
    
})















app.listen(3000, () => {
    console.log("Server is ON port: 3000");
})

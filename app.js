const express = require ("express");
const app = express();
const userModel = require('./usermodel');

app.get("/", (req, res) => {
    res.send("Shubham");

});

app.get("/create", async(req, res) => {
  let createduser = await userModel.create({
    name: "shubhama",
    userName: "shubhampra",
    email: "shubhampra@gmail.com"
 });
  res.send(createduser);
});

app.get("/update", async(req, res) => {
  let updateduser = await userModel.findOneAndUpdate(
    {userName: "shubhampra"},
    {name: "Shivama"},
    {new: true});
   
  res.send(updateduser);
});

app.get("/read", async (req, res) => {
    let users = await userModel.find();
    res.send(users);
});

app.get("/delete", async (req, res) => {
    let deletedUser = await userModel.findOneAndDelete({ name: "Shubhama" });
    res.send(deletedUser);
});



app.listen(3000);
const express = require('express');

const app = express.Router();

const {SignUp, Login, userDetails, logout, allUsers, updateUser, address, getAddress} = require("../controller/user");
const { isAuthenticated } = require('../middlerware/auth');
const { payment } = require('../controller/order');

app.post("/signup", SignUp);
app.post("/login", Login);
app.get("/logout",isAuthenticated, logout);
app.get("/user-details",isAuthenticated, userDetails);
app.get("/all-users",isAuthenticated, allUsers);
app.post("/update-user",isAuthenticated, updateUser);


app.post("/add-new-address",isAuthenticated, address);
app.get("/get-address",isAuthenticated, getAddress);



module.exports = app;
const express = require("express");
const bodyParser = require("body-parser");
const env = require("dotenv");
const mongoose = require("mongoose");

env.config();
const app = express(); //express app object

//Configuring body Parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Welcome to Movie Ticket Booking App");
});

app.listen(process.env.PORT, () => {
  //this callback get executed,once we successfully start the server
  console.log(`Server is running on Port ${process.env.PORT}!!`);

  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("Successfully connected to mongo");
    })
    .catch((err) => {
      console.log("Error connecting to mongo", err);
    });
});

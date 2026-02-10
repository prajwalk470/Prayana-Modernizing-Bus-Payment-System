const express = require("express");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const cors = require("cors");
// const errorHandler = require('./middlewares/errorHandler');
require("dotenv").config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { default: mongoose } = require("mongoose");
const User = require("./models/userModel");

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("database connected");
  });

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "500mb" }));

app.use(bodyParser.urlencoded({ limit: "500mb", extended: true }));

app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      payment_method_types: ["card"],
    });
    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});
// app.use(errorHandler);

app.get("/hello", (req, res) => {
  res.send("hello");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDatabase = require("./db");
const userRoutes = require("./routes/users");
const bookingRoutes = require("./routes/bookings");
const dataRoutes = require("./routes/data");

const app = express();
const port = process.env.PORT || 5000;

connectDatabase();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/data", dataRoutes);

app.listen(port, () => {
  console.log("TicBook backend server running on port " + port);
});

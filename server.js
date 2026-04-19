require("dotenv").config();

//Import express module
const express = require("express");
//create an instance of the express application
const app = express();
//require the config file
const connectDB = require("./config/dbConfig.js");
//require mongoose
const mongoose = require("mongoose");

const path = require("path");
const PORT = process.env.PORT || 3000;
const cors = require("cors");
const { logger } = require("./middleware/logger.js");
const errorHandler = require("./middleware/errorHandler.js");
const corsOptions = require("./config/corsOptions.js");

connectDB(); // Connect to the database before starting the server

//Custom middlerware functions
app.use(logger);

//Cross-origin resource sharing
app.use(cors(corsOptions));

//Built in middlerware functions
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use("/assets", express.static(path.join(__dirname, "/assets")));
app.use("/data", express.static(path.join(__dirname, "data")));

app.use("/", require("./routes/root.js"));
app.use("/students", require("./routes/api/student"));

app.get("/*splat", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "404.html"));
});

app.use(errorHandler);

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});

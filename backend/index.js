
require('dotenv').config();

const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoute");

const { HoldingsModel } = require('./models/HoldingsModel');
const { PositionsModel } = require('./models/PositionsModel');
const { OrdersModel } = require('./models/OrdersModel');
// const { holdings } = require('../dashboard/src/data/data');

const app = express();

const PORT = process.env.PORT || 3000;
const URL = process.env.MONGO_URL;

// app.use(cors());
// app.use(
//   cors({
//     origin: ["http://localhost:3000"],
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );
app.use(cors({
    origin: /^http:\/\/(localhost|127\.0\.0\.1):\d+$/,
    credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use("/", authRoute);
// Dummy Holdings Data
// const tempholdings = [
//     {
//         name: "BHARTIARTL",
//         qty: 2,
//         avg: 538.05,
//         price: 541.15,
//         net: "+0.58%",
//         day: "+2.99%",
//     },
//     {
//         name: "HDFCBANK",
//         qty: 2,
//         avg: 1383.4,
//         price: 1522.35,
//         net: "+10.04%",
//         day: "+0.11%",
//     },
//     {
//         name: "HINDUNILVR",
//         qty: 1,
//         avg: 2335.85,
//         price: 2417.4,
//         net: "+3.49%",
//         day: "+0.21%",
//     },
//     {
//         name: "INFY",
//         qty: 1,
//         avg: 1350.5,
//         price: 1555.45,
//         net: "+15.18%",
//         day: "-1.60%",
//         isLoss: true,
//     },
//     {
//         name: "ITC",
//         qty: 5,
//         avg: 202.0,
//         price: 207.9,
//         net: "+2.92%",
//         day: "+0.80%",
//     },
//     {
//         name: "KPITTECH",
//         qty: 5,
//         avg: 250.3,
//         price: 266.45,
//         net: "+6.45%",
//         day: "+3.54%",
//     },
//     {
//         name: "M&M",
//         qty: 2,
//         avg: 809.9,
//         price: 779.8,
//         net: "-3.72%",
//         day: "-0.01%",
//         isLoss: true,
//     },
//     {
//         name: "RELIANCE",
//         qty: 1,
//         avg: 2193.7,
//         price: 2112.4,
//         net: "-3.71%",
//         day: "+1.44%",
//     },
//     {
//         name: "SBIN",
//         qty: 4,
//         avg: 324.35,
//         price: 430.2,
//         net: "+32.63%",
//         day: "-0.34%",
//         isLoss: true,
//     },
//     {
//         name: "SGBMAY29",
//         qty: 2,
//         avg: 4727.0,
//         price: 4719.0,
//         net: "-0.17%",
//         day: "+0.15%",
//     },
//     {
//         name: "TATAPOWER",
//         qty: 5,
//         avg: 104.2,
//         price: 124.15,
//         net: "+19.15%",
//         day: "-0.24%",
//         isLoss: true,
//     },
//     {
//         name: "TCS",
//         qty: 1,
//         avg: 3041.7,
//         price: 3194.8,
//         net: "+5.03%",
//         day: "-0.25%",
//         isLoss: true,
//     },
//     {
//         name: "WIPRO",
//         qty: 4,
//         avg: 489.3,
//         price: 577.75,
//         net: "+18.08%",
//         day: "+0.32%",
//     },
// ];

// const temppositions= [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

// const tempwatch=[
//   {
//     name: "INFY",
//     price: 1555.45,
//     percent: "-1.60%",
//     isDown: true,
//   },
//   {
//     name: "ONGC",
//     price: 116.8,
//     percent: "-0.09%",
//     isDown: true,
//   },
//   {
//     name: "TCS",
//     price: 3194.8,
//     percent: "-0.25%",
//     isDown: true,
//   },
//   {
//     name: "KPITTECH",
//     price: 266.45,
//     percent: "3.54%",
//     isDown: false,
//   },
//   {
//     name: "QUICKHEAL",
//     price: 308.55,
//     percent: "-0.15%",
//     isDown: true,
//   },
//   {
//     name: "WIPRO",
//     price: 577.75,
//     percent: "0.32%",
//     isDown: false,
//   },
//   {
//     name: "M&M",
//     price: 779.8,
//     percent: "-0.01%",
//     isDown: true,
//   },
//   {
//     name: "RELIANCE",
//     price: 2112.4,
//     percent: "1.44%",
//     isDown: false,
//   },
//   {
//     name: "HUL",
//     price: 512.4,
//     percent: "1.04%",
//     isDown: false,
//   },
// ];

// Route to insert dummy holdings
// app.get('/addholdings', async (req, res) => {
//     try {
//         const existingData = await HoldingsModel.countDocuments();

//         if (existingData > 0) {
//             return res.send("Holdings data already exists!");
//         }

//         await HoldingsModel.insertMany(tempholdings);

//         res.send("Holdings data inserted successfully!");

//     } catch (error) {
//         console.log("Insertion Error:", error);
//         res.status(500).send("Failed to insert holdings data!");
//     }
// });

// // Route to insert Dummy Positions
// app.get('/addpositions', async (req, res) => {
//     try {
//         const existingData = await PositionsModel.countDocuments();

//         if (existingData > 0) {
//             return res.send("Positions data already exists!");
//         }

//         await PositionsModel.insertMany(temppositions);

//         res.send("Positions data inserted successfully!");

//     } catch (error) {
//         console.log("Insertion Error:", error);
//         res.status(500).send("Failed to insert positions data!");
//     }
// });

// app.get('/addwatchlist', async (req, res) => {
//     try {
//         const existingData = await WatchListModel.countDocuments();

//         if (existingData > 0) {
//             return res.send("WatchList data already exists!");
//         }

//         await WatchListModel.insertMany(tempwatch);

//         res.send("WatchList data inserted successfully!");

//     } catch (error) {
//         console.log("Insertion Error:", error);
//         res.status(500).send("Failed to insert watchlist data!");
//     }
// });
app.get("/", (req,res)=>{
    res.send("Home");
})

app.get("/allholdings", async (req,res)=>{
    let data=await HoldingsModel.find({});
    res.send(data);
})

app.get("/allpositions", async (req,res)=>{
    let data=await PositionsModel.find({});
    res.send(data);
})

app.post("/newOrder", async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  newOrder.save();

  res.send("Order saved!");
});
// MongoDB Connection
mongoose.connect(URL)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`App started on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("Database connection failed:", err);
    });

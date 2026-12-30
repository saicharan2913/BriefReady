const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "mng.env") });
const express = require("express");
const briefRoutes = require("./routes/breifRoutes.js");

const connectDB = require("./config/db");
const app = express();
const cors = require("cors"); 
app.use(express.json());
app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public"))); 
app.use("/api/briefs", briefRoutes);
const PORT = process.env.PORT || 8080;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};  
 
app.get("/", (req, res) => {
    res.render("home");
});  
app.get("/briefs", (req, res) => {
    res.render("my-briefs");
});
app.get("/briefs/:id", (req, res) => {
    res.render("view-brief", {
        briefId: req.params.id
    });
});

startServer(); 

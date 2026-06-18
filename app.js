const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const profileRoutes = require("./routes/profileRoutes");



dotenv.config();

const app = express();

/* Import Routes */
const authRoutes =
require("./routes/authRoutes");

const attendanceRoutes =
require("./routes/attendanceRoutes");

/* Middleware */
app.use(cors());
app.use(express.json());

/* Home Route */
app.get("/", (req, res) => {
    res.send(
        "University ERP Backend Running"
    );
});

/* Database Test Route */
app.get("/test-db", async (req, res) => {

    try {

        const connection =
        await connectDB();

        const result =
        await connection.execute(
            `SELECT * FROM dual`
        );

        res.json({
            success: true,
            data: result.rows
        });

        await connection.close();

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/* Auth Routes */
app.use(
    "/api/auth",
    authRoutes
);
/* Profile Routes */
app.use(
"/api/profile",
profileRoutes
);
/* Attendance Routes */
app.use(
"/api/attendance",
attendanceRoutes
);



/* Server */
const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});

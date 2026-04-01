require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");

// Middleware
app.use(cors());
app.use(express.json());

// Routes (جميع المسارات يجب أن تكون قبل الـ Error Handler)
const userRoutes = require("./routes/userRoute");
const projectRoutes = require("./routes/projectRoutes");
const marketRoutes = require("./routes/marketAnalysisRoute");
const financialRoutes = require("./routes/financialAnalysisRoute");
const riskRoutes = require("./routes/riskAssessmentRoute");
const scoringRoutes = require("./routes/scoringRoutes"); // IRI scoring
const reportRoutes = require("./routes/reportRoutes");

app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/financial", financialRoutes);
app.use("/api/risk", riskRoutes);
app.use("/api/score", scoringRoutes); // أفضل endpoint منفصل
app.use("/api", reportRoutes); // تم نقله ليكون قبل معالج الأخطاء

// Swagger Documentation
const setupSwagger = require("./swagger");
setupSwagger(app);

// Error Handler (الآن في المكان الصحيح بنهاية الـ Middleware)
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);

// DB connection
async function dbConnection() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB connected");
  } catch (error) {
    console.log("DB connection error", error);
  }
}
dbConnection();

// Start server (مع قيمة Port افتراضية)
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
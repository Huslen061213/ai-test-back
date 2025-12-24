const express = require("express");
const cors = require("cors");
const multer = require("multer");
const env = require("dotenv");
env.config();
const getImageAnalysis = require("./controller/imageanalysis/ImageAnalysis");
const getImage = require("./controller/imagecreator/ImageCreator");
const getImageCreator = require("./controller/imagecreator/ImageCreator");
const getIngredientRecognition = require("./controller/ingredientrecognition/IngredientRecognition");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 999;

const storage = multer.memoryStorage();

const upload = multer({ storage });

app.post("/image-analysis", upload.single("image"), getImageAnalysis);
app.post("/image-creator", getImage);
app.post("/ingredient-recognition", getIngredientRecognition);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});

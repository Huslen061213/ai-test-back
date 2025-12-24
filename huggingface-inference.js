require("dotenv").config();
const { HfInference } = require("@huggingface/inference");

const client = new HfInference(process.env.HF_API_KEY);

module.exports = client;

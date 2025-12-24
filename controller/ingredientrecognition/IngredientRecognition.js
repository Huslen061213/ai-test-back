const { InferenceClient } = require("@huggingface/inference");

const client = new InferenceClient(process.env.HF_TOKEN);

const getIngredientRecognition = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const chatCompletion = await client.chatCompletion({
      model: "openai/gpt-oss-20b:groq",
      messages: [
        {
          role: "system",
          content:
            "You are a food expert. Extract ingredients from the given food description. Return a clean list.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const resultText =
      chatCompletion.choices?.[0]?.message?.content || "No ingredients found";

    res.json({
      text: resultText,
    });
  } catch (err) {
    console.error("Ingredient recognition error:", err);
    res.status(500).json({ error: "Text generation failed" });
  }
};

module.exports = getIngredientRecognition;

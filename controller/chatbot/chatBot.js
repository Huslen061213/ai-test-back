const { InferenceClient } = require("@huggingface/inference");

if (!process.env.HF_TOKEN) {
  throw new Error("❌ HF_TOKEN is not defined in environment variables");
}

const client = new InferenceClient(process.env.HF_TOKEN);

const chatBot = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({
        error: "Prompt is required and must be a string",
      });
    }

    const response = await client.chatCompletion({
      model: "openai/gpt-oss-20b:groq",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI assistant. Answer clearly and concisely.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const text =
      response?.choices?.[0]?.message?.content ?? "No response generated.";

    return res.status(200).json({
      success: true,
      text,
    });
  } catch (error) {
    console.error("❌ Chatbot error:", error);

    return res.status(500).json({
      success: false,
      error: "Chatbot generation failed",
    });
  }
};

module.exports = chatBot;

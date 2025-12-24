const { InferenceClient } = require("@huggingface/inference");

const client = new InferenceClient(process.env.HF_TOKEN);

const getImageAnalysis = async (req, res) => {
  try {
    const base64Image = req.file.buffer.toString("base64");

    const imageUrl = `data:${req.file.mimetype};base64,${base64Image}`;

    console.log(process.env.HF_TOKEN, "process.env.HF_API_KEY");

    const chatCompletion = await client.chatCompletion({
      model: "zai-org/GLM-4.6V-Flash:novita",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Describe this image in one sentence.",
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
              },
            },
          ],
        },
      ],
    });

    console.log(chatCompletion.choices[0].message);
    console.log(chatCompletion);

    res.json(chatCompletion.choices[0].message);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = getImageAnalysis;

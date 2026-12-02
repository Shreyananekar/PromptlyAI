
import "dotenv/config";

const getHuggingFaceResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.HF_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.HF_MODEL || "Qwen/Qwen2.5-7B-Instruct-1M:fastest",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 200,
    }),
  };

  try {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      options
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("HF RESPONSE:", JSON.stringify(data, null, 2));

      const errorMessage =
        data.error?.message ||
        data.error ||
        data.message ||
        "Hugging Face API request failed";

      throw new Error(
        typeof errorMessage === "string"
          ? errorMessage
          : JSON.stringify(errorMessage)
      );
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      throw new Error("Hugging Face returned an empty response");
    }

    return reply;

  } catch (err) {
    console.error("HF ERROR:", err.message);
    throw err;
  }
};

export default getHuggingFaceResponse;

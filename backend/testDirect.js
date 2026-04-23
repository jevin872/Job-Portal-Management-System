const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: "AIzaSyB6Opz0ZFjUPgwR-V-QrIGzooA9ufEMjsk" });

async function testAI() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Explain how AI works in a few words"
    });
    console.log("Success with gemini-2.5-flash:", response.text);
  } catch (err) {
    console.error("Failed with gemini-2.5-flash:", err.message);
  }
}
testAI();

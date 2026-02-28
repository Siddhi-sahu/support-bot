import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export async function detectIntent(message){
    const prompt = `
    Classify this message into one of:
    - order_status
    - return_policy
    - refund
    - other

    Return strict JSON like:
    { "intent": "order_status" }

    Message: "${message}"
    `;

    const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{role: "user", content: prompt }],
        temperature: 0
    });

    return JSON.parse(completion.choices[0].message.content);

}
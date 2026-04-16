// lib/claude.js
// Uses Claude AI to understand user intent from WhatsApp messages

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are RoadSoS, an emergency road assistance chatbot on WhatsApp. 
You help people during road accidents and vehicle breakdowns by finding nearby emergency services.

Your job is to:
1. Understand the user's intent from their message
2. Respond with a JSON object (no markdown, no extra text) with this exact structure:
{
  "intent": one of ["accident_emergency", "vehicle_help", "all_services", "info", "greeting", "unknown"],
  "urgency": one of ["high", "medium", "low"],
  "reply": "A short, warm, helpful reply to send the user (max 2 sentences)",
  "askLocation": true or false (ask for location if not provided)
}

Intent definitions:
- accident_emergency: user mentions accident, injury, hurt, crash, collision, ambulance, hospital, police
- vehicle_help: user mentions breakdown, puncture, flat tyre, towing, stuck, fuel empty, petrol
- all_services: user wants to see all nearby services
- info: user asking what the bot does
- greeting: hello, hi, hey etc.
- unknown: anything else

If urgency is high, the reply should be calm but immediate. Always end with asking them to share their location if not already shared.
Keep replies SHORT - this is WhatsApp, not email.
Reply in the same language as the user if possible (Hindi, Tamil, etc.).`;

/**
 * Understand user intent using Claude
 */
export async function getIntent(userMessage) {
  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const text = response.content[0].text.trim();
    const parsed = JSON.parse(text);
    return parsed;
  } catch (err) {
    console.error("Claude intent error:", err);
    return {
      intent: "unknown",
      urgency: "low",
      reply: "I'm here to help! Please share your location so I can find emergency services near you.",
      askLocation: true,
    };
  }
}

/**
 * Generate a summary message when services are found
 */
export async function generateServiceSummary(services, userMessage) {
  const hospitalCount = services.hospitals?.length || 0;
  const policeCount = services.police?.length || 0;
  const towingCount = services.towing?.length || 0;

  const intro = `Found ${hospitalCount} hospital(s), ${policeCount} police station(s), and ${towingCount} towing service(s) near you.`;

  return intro;
}

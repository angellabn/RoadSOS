// pages/api/whatsapp.js
// Main Twilio WhatsApp webhook handler

import qs from "qs";
import { getIntent } from "../../lib/claude";
import { getAllEmergencyServices, getCriticalServices, getVehicleServices, formatServicesMessage } from "../../lib/places";
import { sendWhatsApp } from "../../lib/twilio";
import { getSession, updateSession } from "../../lib/session";

export const config = {
  api: { bodyParser: false },
};

// Parse raw body from Twilio (application/x-www-form-urlencoded)
async function parseBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(qs.parse(data)));
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = await parseBody(req);

    const from = body.From?.replace("whatsapp:", "");
    const messageBody = (body.Body || "").trim();
    const latitude = body.Latitude ? parseFloat(body.Latitude) : null;
    const longitude = body.Longitude ? parseFloat(body.Longitude) : null;
    const hasLocation = latitude !== null && longitude !== null;

    if (!from) {
      return res.status(400).json({ error: "No sender" });
    }

    // Get or create session for this user
    const session = getSession(from);
    updateSession(from, { messageCount: session.messageCount + 1 });

    console.log(`📱 Message from ${from}: "${messageBody}" | Location: ${hasLocation ? `${latitude},${longitude}` : "none"}`);

    // ─── CASE 1: User shared their location ───────────────────────────
    if (hasLocation) {
      updateSession(from, {
        step: "has_location",
        lastLocation: { lat: latitude, lng: longitude },
      });

      await sendWhatsApp(from, "📍 Got your location! Searching for nearby services...\n\n⏳ Please wait a moment.");

      // Fetch all services
      const services = await getAllEmergencyServices(latitude, longitude);
      const formatted = formatServicesMessage(services, "all");

      if (!formatted) {
        await sendWhatsApp(
          from,
          "😔 I couldn't find services in your immediate area. Try calling *112* (India emergency) for immediate help.\n\nYou can also try:\n• *108* - Ambulance\n• *100* - Police\n• *1033* - Road accident helpline"
        );
        return res.status(200).send("OK");
      }

      const intro = `🆘 *RoadSoS — Nearby Emergency Services*\n\n`;
      await sendWhatsApp(from, intro + formatted);

      await sendWhatsApp(
        from,
        "💡 *Quick Tip:* Save these numbers:\n• 🚑 *108* - Ambulance (India)\n• 👮 *100* - Police\n• 🔥 *101* - Fire\n• 📞 *112* - Universal Emergency\n\nReply *HELP* anytime to search again."
      );

      return res.status(200).send("OK");
    }

    // ─── CASE 2: Text message — use Claude to understand intent ───────
    const intent = await getIntent(messageBody);
    updateSession(from, { lastIntent: intent.intent });

    // Handle greeting
    if (intent.intent === "greeting" || session.messageCount === 1) {
      await sendWhatsApp(
        from,
        `🆘 *Welcome to RoadSoS!*\n\nI help you find emergency services during road accidents and vehicle breakdowns.\n\n*What I can find near you:*\n🏥 Hospitals & Trauma Centres\n👮 Police Stations\n🚑 Ambulance Services\n🚗 Towing & Vehicle Rescue\n🔧 Puncture Shops\n\n*To get started, simply share your 📍 location* using the WhatsApp attachment button.\n\n_Available 24/7 | Works globally_`
      );
      return res.status(200).send("OK");
    }

    // Handle "info" queries
    if (intent.intent === "info") {
      await sendWhatsApp(
        from,
        `ℹ️ *About RoadSoS*\n\nRoadSoS is an AI-powered emergency assistant for road accident victims and bystanders.\n\nShare your 📍 *location* and I'll instantly show you the nearest:\n• Hospitals & trauma centres\n• Police stations\n• Ambulance services\n• Towing & rescue services\n• Puncture shops\n\n*Built for the IIT Madras Road Safety Hackathon 2026*`
      );
      return res.status(200).send("OK");
    }

    // User has previous location saved — use it
    if (session.lastLocation) {
      const { lat, lng } = session.lastLocation;

      if (intent.intent === "vehicle_help") {
        await sendWhatsApp(from, "🔍 Searching for vehicle services near your last location...");
        const services = await getVehicleServices(lat, lng);
        const formatted = formatServicesMessage(services, "vehicle");
        await sendWhatsApp(from, `🚗 *Vehicle Services Near You*\n\n${formatted}`);
      } else if (intent.intent === "accident_emergency") {
        await sendWhatsApp(from, "🚨 Searching for emergency services near your last location...");
        const services = await getCriticalServices(lat, lng);
        const formatted = formatServicesMessage(services, "emergency");
        await sendWhatsApp(from, `🆘 *Emergency Services Near You*\n\n${formatted}`);
      } else {
        await sendWhatsApp(from, `${intent.reply}\n\nOr share your 📍 *location* again to refresh results.`);
      }

      return res.status(200).send("OK");
    }

    // No location yet — ask for it
    await sendWhatsApp(
      from,
      `${intent.reply}\n\n📍 *Please share your location:*\nTap the 📎 attachment icon → Location → Send Current Location`
    );

    return res.status(200).send("OK");
  } catch (err) {
    console.error("Webhook error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

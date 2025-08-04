import { connectToDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, serviceType, message } = body;

    if (!name || !email || !message) {
      return new Response("Missing fields", { status: 400 });
    }

    await connectToDB();
    const newLead = await Lead.create({ name, email, phone, serviceType, message });

    return Response.json({ success: true, lead: newLead });
  } catch (err) {
    console.error(err);
    return new Response("Server error", { status: 500 });
  }
}

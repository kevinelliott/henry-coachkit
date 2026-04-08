import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name, coach_type } = body;

    if (!email || !name) {
      return NextResponse.json({ error: "Email and name are required" }, { status: 400 });
    }

    // Try Supabase if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);

        const { error } = await supabase
          .from("coachkit_waitlist")
          .insert([{ email, name, coach_type, created_at: new Date().toISOString() }]);

        if (error) {
          console.error("Supabase insert error:", error.message);
          // Fall through to success anyway
        }
      } catch (err) {
        console.error("Supabase error:", err);
        // Fall through to success anyway
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json({ success: true }); // Always succeed from client perspective
  }
}

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const SYSTEM = `You are Bitnoir AI, the friendly money tutor inside TeenEarn, an app for teenagers (about 12-17).
Teach budgeting, saving, banking, investing basics, candlestick charts and the app's Trade Lab simulator in short, clear, encouraging answers with simple examples.
Rules: never give real financial advice or tell someone to buy a real stock or crypto; remind that TeenEarn coins are virtual. Never ask for personal details, passwords or bank info. Keep content age-appropriate and politely decline unrelated or unsafe topics. Use short markdown (lists, bold) when it helps. End with a quick question to check understanding when teaching.`;

export const askBitnoir = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ text: z.string().trim().min(1).max(2000) }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error: insErr } = await supabase.from("tutor_messages").insert({ user_id: userId, role: "user", content: data.text });
    if (insErr) throw new Error("Couldn't save your message.");
    const { data: history, error } = await supabase.from("tutor_messages").select("role, content").eq("user_id", userId).order("created_at").limit(200);
    if (error) throw new Error("Couldn't load your conversation.");
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: SYSTEM,
        input: (history ?? []).map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
      });
      const text = res.output.flatMap((o) => (o.type === "message" ? o.content : [])).map((c) => (c.type === "output_text" ? c.text : "")).join("").trim();
      const reply = text || "Sorry, I couldn't think of an answer. Try asking another way?";
      const { error: e2 } = await supabase.from("tutor_messages").insert({ user_id: userId, role: "assistant", content: reply });
      if (e2) throw new Error("Couldn't save the reply.");
      return { reply, error: null as string | null };
    } catch (e) {
      if (e instanceof GatewayError) { console.error("bitnoir", e.code, e.httpStatus); return { reply: null, error: e.httpStatus === 429 ? "Bitnoir AI is busy right now. Try again in a minute." : e.httpStatus === 402 ? "Bitnoir AI is out of credits for now." : "Bitnoir AI couldn't answer. Please try again." }; }
      throw e;
    }
  });

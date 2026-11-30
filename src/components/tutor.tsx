import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { PageHeading } from "@/components/teenearn";
import { supabase } from "@/integrations/supabase/client";
import { askBitnoir } from "@/lib/tutor.functions";
import logo from "@/assets/bitnoir.png";

type Msg = { id: string; role: "user" | "assistant"; content: string };
const starters = ["What is a budget?", "How do candlestick charts work?", "Why should I save money?", "Explain profit and loss in Trade Lab"];

export function Tutor() {
  const ask = useServerFn(askBitnoir);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    supabase.from("tutor_messages").select("id, role, content").order("created_at").then(({ data, error: e }) => {
      if (e) setError("Couldn't load your past chat."); else setMessages((data ?? []) as Msg[]);
    });
    box.current?.focus();
  }, []);

  const send = async (value: string) => {
    const q = value.trim(); if (!q || busy) return;
    setError(null); setText(""); setBusy(true);
    setMessages((m) => [...m, { id: `local-${Date.now()}`, role: "user", content: q }]);
    try {
      const r = await ask({ data: { text: q } });
      if (r.reply) setMessages((m) => [...m, { id: `local-a-${Date.now()}`, role: "assistant", content: r.reply! }]);
      else setError(r.error);
    } catch { setError("Bitnoir AI couldn't answer. Please try again."); }
    setBusy(false); box.current?.focus();
  };
  const clear = async () => { const { error: e } = await supabase.from("tutor_messages").delete().not("id", "is", null); if (e) setError("Couldn't clear the chat."); else setMessages([]); box.current?.focus(); };

  return <>
    <PageHeading eyebrow="YOUR MONEY TUTOR" title="Ask Bitnoir AI." subtitle="Questions about money, saving or charts? Bitnoir explains it simply.">{messages.length > 0 && <Button variant="secondary" onClick={clear}><Trash2 size={15} />Clear chat</Button>}</PageHeading>
    <section className="tutor-panel">
      <Conversation className="tutor-conversation">
        <ConversationContent>
          {messages.length === 0 ? <ConversationEmptyState icon={<img src={logo} alt="" width={64} height={64} className="tutor-logo" />} title="Hi, I'm Bitnoir AI" description="Pick a question below or ask your own.">
            <div className="tutor-logo-wrap"><img src={logo} alt="Bitnoir AI owl" width={72} height={72} className="tutor-logo" /><h3>Hi, I’m Bitnoir AI</h3><p className="muted-copy">Pick a question or ask your own.</p><div className="tutor-starters">{starters.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => send(s)}>{s}</Button>)}</div></div>
          </ConversationEmptyState> : messages.map((m) => <Message from={m.role} key={m.id}>{m.role === "assistant" && <img src={logo} alt="" width={28} height={28} className="tutor-avatar" />}<MessageContent className={m.role === "user" ? "tutor-user" : ""}>{m.role === "assistant" ? <MessageResponse>{m.content}</MessageResponse> : m.content}</MessageContent></Message>)}
          {busy && <Message from="assistant"><img src={logo} alt="" width={28} height={28} className="tutor-avatar" /><MessageContent><Shimmer>Bitnoir is thinking…</Shimmer></MessageContent></Message>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      {error && <p className="answer-feedback" role="alert">{error}</p>}
      <PromptInput onSubmit={(msg) => send(msg.text ?? "")}>
        <PromptInputTextarea ref={box} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask Bitnoir AI about money…" aria-label="Message Bitnoir AI" />
        <PromptInputFooter className="justify-end"><PromptInputSubmit status={busy ? "submitted" : "ready"} disabled={busy || !text.trim()} aria-label="Send" /></PromptInputFooter>
      </PromptInput>
      <small className="muted-copy">Bitnoir AI is a learning helper, not a financial advisor. Coins in TeenEarn are virtual.</small>
    </section>
  </>;
}

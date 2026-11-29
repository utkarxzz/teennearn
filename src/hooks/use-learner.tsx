import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { SimAccount, Trade } from "@/lib/release2";

export type LearnerState = {
  xp: number; coins: number; completedLessons: string[]; claimedChallenges: string[]; savedModules: string[];
  activeDays: string[]; budgetWins: number; patternsSpotted: number; trade: SimAccount;
};
type Ctx = {
  status: "loading" | "signedOut" | "signedIn";
  name: string; avatar: string | null; state: LearnerState | null;
  refresh: () => Promise<void>;
  completeLesson: (id: string) => Promise<boolean>;
  recordGame: (kind: "budget" | "pattern") => Promise<void>;
  claimChallenge: (id: string) => Promise<number>;
  toggleSaved: (id: string) => Promise<void>;
  saveTrade: (account: SimAccount) => Promise<void>;
  signOut: () => Promise<void>;
};
const LearnerContext = createContext<Ctx | null>(null);
export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error("useLearner must be used inside LearnerProvider");
  return ctx;
}

export function LearnerProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [name, setName] = useState("Learner");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [state, setState] = useState<LearnerState | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;
  const refresh = useCallback(async () => {
    if (!userId) return;
    const [{ data: profile }, { data: row }] = await Promise.all([
      supabase.from("profiles").select("display_name, avatar_url").eq("id", userId).maybeSingle(),
      supabase.from("learner_state").select("*").eq("user_id", userId).maybeSingle(),
    ]);
    if (profile) { setName(profile.display_name); setAvatar(profile.avatar_url); }
    if (row) setState({
      xp: row.xp, coins: row.coins, completedLessons: row.completed_lessons, claimedChallenges: row.claimed_challenges,
      savedModules: row.saved_modules, activeDays: row.active_days, budgetWins: row.budget_wins, patternsSpotted: row.patterns_spotted,
      trade: { cash: Number(row.trade_cash), holdings: (row.trade_holdings ?? {}) as Record<string, number>, history: (row.trade_history ?? []) as Trade[] },
    });
  }, [userId]);

  useEffect(() => {
    if (!userId) { setState(null); return; }
    supabase.rpc("mark_active").then(() => refresh());
  }, [userId, refresh]);

  const value: Ctx = {
    status: session === undefined ? "loading" : session ? "signedIn" : "signedOut",
    name, avatar, state, refresh,
    completeLesson: async (id) => { const { data } = await supabase.rpc("complete_lesson", { lesson_id: id }); await refresh(); return Boolean(data); },
    recordGame: async (kind) => { await supabase.rpc("record_game", { kind }); await refresh(); },
    claimChallenge: async (id) => { const { data } = await supabase.rpc("claim_challenge", { challenge_id: id }); await refresh(); return data ?? 0; },
    toggleSaved: async (id) => {
      if (!userId || !state) return;
      const next = state.savedModules.includes(id) ? state.savedModules.filter((x) => x !== id) : [...state.savedModules, id];
      setState({ ...state, savedModules: next });
      await supabase.from("learner_state").update({ saved_modules: next }).eq("user_id", userId);
    },
    saveTrade: async (account) => {
      if (!userId || !state) return;
      setState({ ...state, trade: account });
      await supabase.from("learner_state").update({ trade_cash: account.cash, trade_holdings: account.holdings, trade_history: account.history }).eq("user_id", userId);
    },
    signOut: async () => { await supabase.auth.signOut(); },
  };
  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

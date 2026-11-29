CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Learner',
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own profile read" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Own profile update" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE TABLE public.learner_state (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  xp integer NOT NULL DEFAULT 0,
  coins integer NOT NULL DEFAULT 0,
  completed_lessons text[] NOT NULL DEFAULT '{}',
  claimed_challenges text[] NOT NULL DEFAULT '{}',
  saved_modules text[] NOT NULL DEFAULT '{}',
  active_days date[] NOT NULL DEFAULT '{}',
  budget_wins integer NOT NULL DEFAULT 0,
  patterns_spotted integer NOT NULL DEFAULT 0,
  trade_cash numeric NOT NULL DEFAULT 10000,
  trade_holdings jsonb NOT NULL DEFAULT '{}'::jsonb,
  trade_history jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.learner_state TO authenticated;
GRANT UPDATE (saved_modules, trade_cash, trade_holdings, trade_history, updated_at) ON public.learner_state TO authenticated;
GRANT ALL ON public.learner_state TO service_role;
ALTER TABLE public.learner_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own state read" ON public.learner_state FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Own state update" ON public.learner_state FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1), 'Learner'), NEW.raw_user_meta_data->>'avatar_url');
  INSERT INTO public.learner_state (user_id) VALUES (NEW.id);
  RETURN NEW;
END; $$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Records today as an active day (for streaks).
CREATE OR REPLACE FUNCTION public.mark_active() RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE public.learner_state SET active_days = array_append(active_days, current_date), updated_at = now()
  WHERE user_id = auth.uid() AND NOT (current_date = ANY(active_days));
$$;

-- Awards 20 XP and 10 coins once per lesson.
CREATE OR REPLACE FUNCTION public.complete_lesson(lesson_id text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n int;
BEGIN
  IF lesson_id !~ '^[a-z0-9-]{1,40}$' THEN RAISE EXCEPTION 'invalid lesson'; END IF;
  UPDATE public.learner_state SET completed_lessons = array_append(completed_lessons, lesson_id), xp = xp + 20, coins = coins + 10, updated_at = now()
  WHERE user_id = auth.uid() AND NOT (lesson_id = ANY(completed_lessons));
  GET DIAGNOSTICS n = ROW_COUNT; RETURN n > 0;
END; $$;

-- Records a game result: kind 'budget' or 'pattern'.
CREATE OR REPLACE FUNCTION public.record_game(kind text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF kind = 'budget' THEN UPDATE public.learner_state SET budget_wins = budget_wins + 1, xp = xp + 15, updated_at = now() WHERE user_id = auth.uid();
  ELSIF kind = 'pattern' THEN UPDATE public.learner_state SET patterns_spotted = patterns_spotted + 1, xp = xp + 5, updated_at = now() WHERE user_id = auth.uid();
  ELSE RAISE EXCEPTION 'invalid kind'; END IF;
END; $$;

-- Claims a weekly challenge once, only when its real target is met.
CREATE OR REPLACE FUNCTION public.claim_challenge(challenge_id text) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s public.learner_state; reward int; met boolean;
BEGIN
  SELECT * INTO s FROM public.learner_state WHERE user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND OR challenge_id = ANY(s.claimed_challenges) THEN RETURN 0; END IF;
  IF challenge_id = 'w-lessons' THEN reward := 50; met := cardinality(s.completed_lessons) >= 5;
  ELSIF challenge_id = 'w-patterns' THEN reward := 40; met := s.patterns_spotted >= 3;
  ELSIF challenge_id = 'w-budget' THEN reward := 30; met := s.budget_wins >= 1;
  ELSE RETURN 0; END IF;
  IF NOT met THEN RETURN 0; END IF;
  UPDATE public.learner_state SET claimed_challenges = array_append(claimed_challenges, challenge_id), coins = coins + reward, updated_at = now() WHERE user_id = auth.uid();
  RETURN reward;
END; $$;

REVOKE EXECUTE ON FUNCTION public.mark_active(), public.complete_lesson(text), public.record_game(text), public.claim_challenge(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.mark_active(), public.complete_lesson(text), public.record_game(text), public.claim_challenge(text) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
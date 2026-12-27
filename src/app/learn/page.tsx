"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import RequireAuth from "@/components/RequireAuth";
import {
  getPathSteps,
  getCompletedStepIds,
  summarizeLevels,
  isStepUnlocked,
  LEVEL_ORDER,
} from "@/lib/data/path";
import { countDue } from "@/lib/data/flashcards";
import { markActiveToday } from "@/lib/data/profile";
import { DAILY_GOAL_XP, getXp } from "@/lib/dailyGoal";
import { isPlacementLevel, levelsFrom } from "@/lib/placement";
import {
  ContinueCard,
  LearnHeader,
  PlacementCard,
  StatsCard,
  LevelTabs,
  ReviewBanner,
  StepTimeline,
} from "@/components/LearnPath";
import type { PathStep } from "@/lib/types/database";

function LearnContent() {
  const { user } = useAuth();
  const [steps, setSteps] = useState<PathStep[] | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [due, setDue] = useState<number | null>(null);
  const [streak, setStreak] = useState<number | null>(null);
  const [xp, setXp] = useState(0);
  const placed = user?.user_metadata?.placement_level;
  const placement = isPlacementLevel(placed) ? placed : null;

  useEffect(() => {
    getPathSteps().then(setSteps);
  }, []);

  useEffect(() => {
    if (!user) return;
    Promise.resolve(getXp(user.id).xp).then(setXp);
    getCompletedStepIds(user.id).then(setCompleted);
    countDue(user.id).then(setDue).catch(() => setDue(0));
    markActiveToday(user.id)
      .then((profile) => setStreak(profile.streak_count))
      .catch(() => setStreak(0));
  }, [user]);

  const levels = useMemo(
    () => (steps ? summarizeLevels(steps, completed) : []),
    [steps, completed]
  );

  // With a placement result, the path starts at that level; lower levels
  // stay open but only come up once everything from there on is done.
  const ordered = useMemo(() => levelsFrom(levels, placement), [levels, placement]);

  const defaultLevel = useMemo(() => {
    const firstUnfinished = ordered.find((l) => l.available && l.percent < 100);
    const fallback = ordered.find((l) => l.available);
    return (firstUnfinished ?? fallback)?.level ?? LEVEL_ORDER[0];
  }, [ordered]);

  const nextStep = useMemo(() => {
    if (!steps) return null;
    for (const level of ordered) {
      const idx = level.steps.findIndex((st) => !completed.has(st.id));
      if (idx >= 0 && isStepUnlocked(level.steps, idx, completed)) return level.steps[idx];
    }
    return null;
  }, [steps, ordered, completed]);

  if (!steps) {
    return (
      <div className="space-y-4" aria-busy="true">
        <div className="h-24 animate-pulse rounded-2xl bg-stone-900" />
        <div className="h-16 animate-pulse rounded-2xl bg-stone-900" />
        <div className="h-16 animate-pulse rounded-2xl bg-stone-900" />
      </div>
    );
  }

  const effectiveLevel = selectedLevel ?? defaultLevel;
  const current = levels.find((l) => l.level === effectiveLevel);
  const nextNumber = nextStep
    ? (levels.find((l) => l.level === nextStep.level)?.steps.findIndex((st) => st.id === nextStep.id) ?? 0) + 1
    : 0;

  return (
    <div className="animate-fade-in grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
      <div className="min-w-0 space-y-6">
        <LearnHeader />

        {nextStep && (
          <ContinueCard step={nextStep} number={nextNumber} fresh={completed.size === 0} />
        )}

        <PlacementCard placement={placement} prominent={!placement && completed.size < 3} />

        <LevelTabs levels={levels} active={effectiveLevel} onSelect={setSelectedLevel} />

        {current && current.available && <StepTimeline level={current} completed={completed} />}
      </div>

      <aside className="hidden space-y-4 lg:sticky lg:top-8 lg:block lg:self-start">
        <StatsCard streak={streak ?? 0} xp={xp} goal={DAILY_GOAL_XP} />
        {due !== null && due > 0 && <ReviewBanner due={due} />}
      </aside>
    </div>
  );
}

export default function LearnPage() {
  return (
    <RequireAuth>
      <LearnContent />
    </RequireAuth>
  );
}

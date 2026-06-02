import { useMemo } from "react";
import {
  Ticket as TicketIcon,
  BookOpenCheck,
  Brain,
  Flame,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { tickets } from "@/data/tickets";
import { knowledgeBase } from "@/data/knowledgeBase";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-lg",
            accent
          )}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-none">{value}</p>
          <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
        </div>
      </CardContent>
    </Card>
  );
}

function QuizTrend({ attempts }) {
  if (attempts.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        Take a quiz to see your score trend here.
      </p>
    );
  }
  const points = attempts.map((a) => Math.round((a.correct / a.total) * 100));
  const W = 480;
  const H = 140;
  const pad = 16;
  const maxX = Math.max(1, points.length - 1);
  const coords = points.map((p, i) => {
    const x = pad + (i / maxX) * (W - pad * 2);
    const y = H - pad - (p / 100) * (H - pad * 2);
    return [x, y];
  });
  const path = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const area =
    `M ${pad} ${H - pad} ` +
    coords.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") +
    ` L ${(W - pad).toFixed(1)} ${H - pad} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 50, 100].map((g) => {
        const y = H - pad - (g / 100) * (H - pad * 2);
        return (
          <line
            key={g}
            x1={pad}
            x2={W - pad}
            y1={y}
            y2={y}
            stroke="hsl(var(--border))"
            strokeDasharray="3 4"
          />
        );
      })}
      <path d={area} fill="url(#trendFill)" />
      <path
        d={path}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="hsl(var(--primary))" />
      ))}
    </svg>
  );
}

export default function Dashboard() {
  const {
    completedTickets,
    quizAttempts,
    readArticles,
    streak,
    reset,
  } = useProgress();

  const ticketStats = useMemo(() => {
    const entries = Object.values(completedTickets);
    const avg =
      entries.length === 0
        ? 0
        : Math.round(
            entries.reduce((s, e) => s + e.score, 0) / entries.length
          );
    return { count: entries.length, avg };
  }, [completedTickets]);

  const bestQuiz = useMemo(() => {
    if (quizAttempts.length === 0) return 0;
    return Math.max(
      ...quizAttempts.map((a) => Math.round((a.correct / a.total) * 100))
    );
  }, [quizAttempts]);

  const readCount = Object.keys(readArticles).length;
  const ticketPct = Math.round((ticketStats.count / tickets.length) * 100);
  const kbPct = Math.round((readCount / knowledgeBase.length) * 100);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={TicketIcon}
          label="Tickets handled"
          value={`${ticketStats.count}/${tickets.length}`}
          sub={ticketStats.count ? `Avg score ${ticketStats.avg}/100` : "Start practicing"}
          accent="bg-primary/10 text-primary"
        />
        <StatCard
          icon={Brain}
          label="Best quiz score"
          value={`${bestQuiz}%`}
          sub={`${quizAttempts.length} attempt${quizAttempts.length === 1 ? "" : "s"}`}
          accent="bg-success/10 text-success"
        />
        <StatCard
          icon={BookOpenCheck}
          label="Articles read"
          value={`${readCount}/${knowledgeBase.length}`}
          accent="bg-amber-500/10 text-amber-500"
        />
        <StatCard
          icon={Flame}
          label="Day streak"
          value={streak.count}
          sub={streak.count ? "Keep it going!" : "Train today to start"}
          accent="bg-orange-500/10 text-orange-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Completion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span>Ticket queue</span>
                <span className="font-medium">{ticketPct}%</span>
              </div>
              <Progress value={ticketPct} />
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span>Knowledge base</span>
                <span className="font-medium">{kbPct}%</span>
              </div>
              <Progress value={kbPct} />
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span>Avg reply quality</span>
                <span className="font-medium">{ticketStats.avg}/100</span>
              </div>
              <Progress value={ticketStats.avg} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="size-4 text-primary" />
              Quiz score trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <QuizTrend attempts={quizAttempts} />
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (
              window.confirm(
                "Reset all your training progress? This can't be undone."
              )
            ) {
              reset();
            }
          }}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="size-4" />
          Reset progress
        </Button>
      </div>
    </div>
  );
}

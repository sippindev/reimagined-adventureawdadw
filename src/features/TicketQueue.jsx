import { useMemo, useState } from "react";
import {
  Inbox,
  Mail,
  MessageSquare,
  CheckCircle2,
  Lightbulb,
  Eye,
  EyeOff,
  Send,
  RotateCcw,
  AlertTriangle,
  ThumbsUp,
} from "lucide-react";
import { tickets, priorityMeta } from "@/data/tickets";
import { scoreReply } from "@/lib/scoreReply";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function ChannelIcon({ channel }) {
  if (channel === "Chat") return <MessageSquare className="size-3.5" />;
  return <Mail className="size-3.5" />;
}

export default function TicketQueue() {
  const { completedTickets, completeTicket } = useProgress();
  const [activeId, setActiveId] = useState(tickets[0].id);
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState(null);
  const [showIdeal, setShowIdeal] = useState(false);
  const [showTips, setShowTips] = useState(false);

  const active = useMemo(
    () => tickets.find((t) => t.id === activeId),
    [activeId]
  );

  function selectTicket(id) {
    setActiveId(id);
    setDraft("");
    setResult(null);
    setShowIdeal(false);
    setShowTips(false);
  }

  function handleSubmit() {
    if (!draft.trim()) return;
    const r = scoreReply(draft, active);
    setResult(r);
    setShowIdeal(true);
    completeTicket(active.id, r.score);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      {/* Queue list */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <Inbox className="size-4" />
          Ticket Queue
          <Badge variant="secondary" className="ml-auto">
            {Object.keys(completedTickets).length}/{tickets.length} done
          </Badge>
        </div>
        <div className="space-y-2">
          {tickets.map((t) => {
            const done = completedTickets[t.id];
            const isActive = t.id === activeId;
            return (
              <button
                key={t.id}
                onClick={() => selectTicket(t.id)}
                className={cn(
                  "w-full rounded-lg border p-3 text-left transition-colors",
                  isActive
                    ? "border-primary bg-accent"
                    : "hover:border-primary/40 hover:bg-accent/40"
                )}
              >
                <div className="mb-1 flex items-center gap-2">
                  <Badge variant={priorityMeta[t.priority].variant} className="text-[10px]">
                    {priorityMeta[t.priority].label}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ChannelIcon channel={t.channel} />
                    {t.provider}
                  </span>
                  {done && (
                    <CheckCircle2 className="ml-auto size-4 text-success" />
                  )}
                </div>
                <p className="line-clamp-2 text-sm font-medium leading-snug">
                  {t.subject}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t.customer} · {t.category}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail + reply */}
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={priorityMeta[active.priority].variant}>
                {priorityMeta[active.priority].label} priority
              </Badge>
              <Badge variant="outline">{active.category}</Badge>
              <Badge variant="outline" className="gap-1">
                <ChannelIcon channel={active.channel} />
                {active.channel}
              </Badge>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {active.id}
              </span>
            </div>
            <CardTitle className="pt-1 text-xl">{active.subject}</CardTitle>
            <p className="text-sm text-muted-foreground">
              From <span className="font-medium text-foreground">{active.customer}</span> ·{" "}
              {active.provider}
            </p>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border bg-muted/40 p-4 text-sm leading-relaxed whitespace-pre-line">
              {active.body}
            </div>
          </CardContent>
        </Card>

        {/* Reply box */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your reply</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Draft your response to the customer here… Lead with empathy, then a clear solution."
              className="min-h-[180px] font-sans leading-relaxed"
            />
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleSubmit} disabled={!draft.trim()}>
                <Send className="size-4" />
                Submit reply
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowTips((s) => !s)}
              >
                <Lightbulb className="size-4" />
                {showTips ? "Hide tips" : "Coaching tips"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowIdeal((s) => !s)}
              >
                {showIdeal ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                {showIdeal ? "Hide model answer" : "Show model answer"}
              </Button>
              {(draft || result) && (
                <Button
                  variant="ghost"
                  onClick={() => selectTicket(active.id)}
                  className="ml-auto"
                >
                  <RotateCcw className="size-4" />
                  Reset
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Coaching tips */}
        {showTips && (
          <Card className="border-primary/30 bg-accent/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb className="size-4 text-primary" />
                Coaching tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {active.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {tip}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Score feedback */}
        {result && (
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Feedback</CardTitle>
                <Badge
                  variant={
                    result.score >= 75
                      ? "success"
                      : result.score >= 50
                      ? "default"
                      : "destructive"
                  }
                  className="text-sm"
                >
                  Score: {result.score}/100
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {result.feedback.map((f, i) => (
                  <li key={i} className="flex gap-2">
                    {f.kind === "good" ? (
                      <ThumbsUp className="mt-0.5 size-4 shrink-0 text-success" />
                    ) : (
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                    )}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Model answer */}
        {showIdeal && (
          <Card className="border-success/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="size-4 text-success" />
                Model answer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Separator className="mb-3" />
              <div className="text-sm leading-relaxed whitespace-pre-line">
                {active.idealResponse}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  User,
  Headphones,
  Repeat,
} from "lucide-react";
import { callScenarios, moodMeta, pickOpener } from "@/data/calls";
import { scoreCall } from "@/lib/scoreCall";
import { getSpeechSupport, useSpeaker, useListener } from "@/hooks/useSpeech";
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

const support = getSpeechSupport();

export default function VoiceCall() {
  const { completeTicket } = useProgress();
  const { speak, stop: stopSpeaking, speaking } = useSpeaker();
  const {
    start,
    stop: stopListening,
    reset: resetListener,
    listening,
    transcript,
    interim,
    error,
  } = useListener();

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | ringing | live | result
  const [result, setResult] = useState(null);
  // The user's reply. Speech recognition fills it in, but it can also be
  // typed directly — so the trainer works even when the mic is blocked
  // (e.g. Brave, or denied permission).
  const [typed, setTyped] = useState("");

  const scenario = callScenarios[index];
  // The exact line the customer is saying right now (varies per call/replay).
  const [spokenLine, setSpokenLine] = useState(scenario.line);
  // The customer's reaction line shown after the trainee replies.
  const [reaction, setReaction] = useState("");

  // Whatever the recognizer has heard so far (final + in-progress).
  const heard = useMemo(
    () => (transcript + " " + interim).trim(),
    [transcript, interim]
  );

  // The reply we actually score: live speech if listening, else the box.
  const replyText = (listening ? heard : typed).trim();

  // Cut off the customer's voice before opening the mic so it isn't
  // picked up by speech recognition.
  function startTalking() {
    stopSpeaking();
    start();
  }

  // Stop the mic and drop whatever was heard into the editable box so it
  // can be reviewed, tweaked, or scored.
  function stopTalking() {
    stopListening();
    if (heard) setTyped(heard);
  }

  async function answerCall() {
    setPhase("ringing");
    setResult(null);
    setReaction("");
    setTyped("");
    resetListener();
    // Pick a fresh opening line each call for variety.
    const line = pickOpener(scenario);
    setSpokenLine(line);
    // brief "connecting" beat, then the customer speaks
    await new Promise((r) => setTimeout(r, 600));
    setPhase("live");
    await speak(line, scenario.gender);
  }

  function replayCustomer() {
    speak(spokenLine, scenario.gender);
  }

  async function endCallAndScore() {
    stopListening();
    stopSpeaking();
    const said = replyText;
    const r = { ...scoreCall(said, scenario), said };
    // Make sure the editable box reflects the scored text on the result screen.
    setTyped(said);
    setResult(r);
    setPhase("result");
    // Voice calls feed the same progress tracker as tickets.
    completeTicket(`call-${scenario.id}`, r.score);

    // The customer responds in character, then the coach gives the verdict.
    const customerReply = r.passed ? scenario.passLine : scenario.failLine;
    setReaction(customerReply);
    await speak(customerReply, scenario.gender);
    speak(
      r.passed
        ? "Nice work. You passed this call."
        : "Good effort. Review the missing points and try again.",
      "female"
    );
  }

  function nextScenario() {
    stopSpeaking();
    const nextIdx = (index + 1) % callScenarios.length;
    setIndex(nextIdx);
    setSpokenLine(callScenarios[nextIdx].line);
    setPhase("idle");
    setResult(null);
    setReaction("");
    setTyped("");
    resetListener();
  }

  function restart() {
    stopSpeaking();
    setPhase("idle");
    setResult(null);
    setReaction("");
    setTyped("");
    resetListener();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {!support.synth && (
        <Banner
          tone="warn"
          text="Your browser can't play the customer's voice. Try Chrome or Edge for the full experience."
        />
      )}
      {support.synth && !support.recognition && (
        <Banner
          tone="warn"
          text="Voice input isn't available in this browser (Brave blocks it by default, and Firefox/Safari don't support it). You'll still hear the customer talk — just type your reply in the box and we'll score it. For talking back by voice, use Chrome or Edge."
        />
      )}
      {error === "not-allowed" && (
        <Banner
          tone="error"
          text="Microphone access was blocked. You can still type your reply below, or allow mic permission to answer by voice."
        />
      )}
      {(error === "network" || error === "service-not-allowed") && (
        <Banner
          tone="warn"
          text="Speech recognition was blocked by the browser. Type your reply below instead, or enable Web Speech (in Brave: Settings → Shields/Privacy)."
        />
      )}

      <Card className="overflow-hidden">
        {/* Caller header */}
        <div className="flex items-center gap-4 border-b bg-gradient-to-r from-primary/10 to-transparent p-5">
          <div className="relative">
            <div
              className={cn(
                "flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary",
                speaking && "ring-4 ring-primary/30"
              )}
            >
              <User className="size-7" />
            </div>
            {speaking && (
              <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Volume2 className="size-3" />
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold">{scenario.name}</h3>
              <Badge variant="secondary" className="capitalize">
                {scenario.gender} caller
              </Badge>
              {moodMeta[scenario.mood] && (
                <Badge variant={moodMeta[scenario.mood].variant}>
                  {moodMeta[scenario.mood].label}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {scenario.provider} · {scenario.topic}
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-xs">
            {scenario.id}
          </Badge>
        </div>

        <CardContent className="space-y-4 p-5">
          {/* Customer transcript bubble */}
          {phase !== "idle" && (
            <div className="flex gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                <User className="size-4" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
                {phase === "ringing" ? (
                  <span className="text-muted-foreground">Connecting…</span>
                ) : (
                  <>“{spokenLine}”</>
                )}
              </div>
            </div>
          )}

          {/* Your reply — spoken (live) or typed */}
          {(phase === "live" || phase === "result") && (
            <div className="flex flex-row-reverse gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Headphones className="size-4" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                {listening ? (
                  // Live speech: final words solid, in-progress words faded so
                  // you can see it being written as you talk.
                  <div
                    className={cn(
                      "min-h-[44px] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm",
                      transcript || interim
                        ? "bg-primary text-primary-foreground"
                        : "border border-dashed text-muted-foreground"
                    )}
                  >
                    {transcript || interim ? (
                      <>
                        {transcript}
                        {interim && (
                          <span className="opacity-60">
                            {transcript ? " " : ""}
                            {interim}
                          </span>
                        )}
                        <span className="ml-0.5 inline-block w-1.5 animate-pulse">▍</span>
                      </>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Mic className="size-3.5" />
                        Listening… start speaking your reply
                      </span>
                    )}
                  </div>
                ) : (
                  // Editable reply box — works without a mic.
                  <Textarea
                    value={typed}
                    onChange={(e) => setTyped(e.target.value)}
                    readOnly={phase === "result"}
                    placeholder="Type your reply here, or press Talk to answer by voice…"
                    className="min-h-[80px] bg-background"
                  />
                )}
              </div>
            </div>
          )}

          {/* Customer's spoken reaction to your reply */}
          {phase === "result" && reaction && (
            <div className="flex animate-fade-in gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                <User className="size-4" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
                “{reaction}”
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {phase === "idle" && (
              <Button size="lg" variant="success" onClick={answerCall}>
                <PhoneCall className="size-4" />
                Answer call
              </Button>
            )}

            {phase === "ringing" && (
              <Button size="lg" disabled>
                <Phone className="size-4 animate-pulse" />
                Connecting…
              </Button>
            )}

            {phase === "live" && (
              <>
                {support.recognition && (
                  <Button
                    size="lg"
                    variant={listening ? "destructive" : "default"}
                    onClick={listening ? stopTalking : startTalking}
                  >
                    {listening ? (
                      <>
                        <MicOff className="size-4" />
                        Stop mic
                      </>
                    ) : (
                      <>
                        <Mic className="size-4" />
                        {transcript ? "Resume mic" : "Talk"}
                      </>
                    )}
                  </Button>
                )}
                <Button variant="outline" onClick={replayCustomer} disabled={speaking}>
                  <Repeat className="size-4" />
                  Replay
                </Button>
                <Button
                  size="lg"
                  variant="success"
                  onClick={endCallAndScore}
                  disabled={!replyText}
                >
                  <PhoneOff className="size-4" />
                  End & score
                </Button>
              </>
            )}

            {phase === "result" && (
              <>
                <Button variant="outline" onClick={restart}>
                  <RotateCcw className="size-4" />
                  Retry call
                </Button>
                <Button onClick={nextScenario}>
                  Next caller
                  <Phone className="size-4" />
                </Button>
              </>
            )}
          </div>

          {/* Live listening indicator */}
          {listening && (
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="flex gap-0.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-1 animate-pulse rounded-full bg-primary"
                    style={{
                      height: 6 + ((i % 3) + 1) * 4,
                      animationDelay: `${i * 120}ms`,
                    }}
                  />
                ))}
              </span>
              Recording your voice… take your time, pauses are fine.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Result */}
      {phase === "result" && result && (
        <Card
          className={cn(
            "animate-fade-in",
            result.passed ? "border-success/40" : "border-destructive/40"
          )}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-lg">
              <span className="flex items-center gap-2">
                {result.passed ? (
                  <CheckCircle2 className="size-6 text-success" />
                ) : (
                  <XCircle className="size-6 text-destructive" />
                )}
                {result.passed ? "Passed! 🎉" : "Not quite yet"}
              </span>
              <Badge variant={result.passed ? "success" : "destructive"}>
                {result.score}/100
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="mb-1 font-medium text-muted-foreground">
                Your reply:
              </p>
              <p className="rounded-lg border bg-muted/40 p-3 italic">
                {result.said ? `“${result.said}”` : "(nothing captured)"}
              </p>
            </div>

            {result.requiredHits.length > 0 && (
              <p className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                You covered: {result.requiredHits.join(", ")}.
              </p>
            )}
            {result.missingRequired.length > 0 && (
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                You missed key point(s): {result.missingRequired.join(", ")}.
              </p>
            )}
            {!result.enoughWords && (
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                Your reply was very short — give a fuller, reassuring answer.
              </p>
            )}

            <div className="rounded-lg border border-primary/30 bg-accent/30 p-3">
              <p className="font-medium text-primary">Coach tip</p>
              <p className="text-muted-foreground">{scenario.passHint}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Banner({ tone, text }) {
  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-lg border p-3 text-sm",
        tone === "error"
          ? "border-destructive/40 bg-destructive/10 text-destructive"
          : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
      )}
    >
      <AlertTriangle className="mt-0.5 size-4 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

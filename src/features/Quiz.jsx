import { useMemo, useState } from "react";
import {
  Check,
  X,
  ArrowRight,
  RotateCcw,
  Trophy,
  GraduationCap,
} from "lucide-react";
import { quizQuestions } from "@/data/quiz";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Quiz() {
  const { recordQuiz } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[index];
  const total = quizQuestions.length;
  const progress = useMemo(
    () => Math.round((index / total) * 100),
    [index, total]
  );

  function choose(i) {
    if (locked) return;
    setSelected(i);
    setLocked(true);
    if (i === q.correct) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (index + 1 >= total) {
      recordQuiz(correctCount, total);
      setFinished(true);
      return;
    }
    setIndex((n) => n + 1);
    setSelected(null);
    setLocked(false);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setLocked(false);
    setCorrectCount(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((correctCount / total) * 100);
    const passed = pct >= 70;
    return (
      <Card className="mx-auto max-w-xl text-center">
        <CardContent className="space-y-4 p-8">
          <div
            className={cn(
              "mx-auto flex size-16 items-center justify-center rounded-full",
              passed ? "bg-success/15 text-success" : "bg-amber-500/15 text-amber-500"
            )}
          >
            <Trophy className="size-8" />
          </div>
          <h2 className="text-2xl font-bold">
            {passed ? "Well done!" : "Keep practicing!"}
          </h2>
          <p className="text-muted-foreground">
            You scored{" "}
            <span className="font-semibold text-foreground">
              {correctCount}/{total}
            </span>{" "}
            ({pct}%)
          </p>
          <Progress value={pct} className="mx-auto max-w-xs" />
          <p className="text-sm text-muted-foreground">
            {passed
              ? "You're handling these scenarios like a pro. Try the ticket queue next."
              : "Review the knowledge base, then retake the quiz to lock it in."}
          </p>
          <Button onClick={restart} className="mt-2">
            <RotateCcw className="size-4" />
            Retake quiz
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center gap-3">
        <GraduationCap className="size-5 text-primary" />
        <Progress value={progress} className="flex-1" />
        <span className="text-sm font-medium text-muted-foreground">
          {index + 1}/{total}
        </span>
      </div>

      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit">
            {q.category}
          </Badge>
          <CardTitle className="pt-1 text-lg leading-snug">
            {q.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correct;
            const isChosen = i === selected;
            const show = locked;
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={locked}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors",
                  !show && "hover:border-primary/50 hover:bg-accent/40",
                  show && isCorrect && "border-success bg-success/10",
                  show && isChosen && !isCorrect && "border-destructive bg-destructive/10",
                  show && !isCorrect && !isChosen && "opacity-60"
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                    show && isCorrect && "border-success bg-success text-success-foreground",
                    show && isChosen && !isCorrect &&
                      "border-destructive bg-destructive text-destructive-foreground",
                    !show && "border-muted-foreground/40"
                  )}
                >
                  {show && isCorrect ? (
                    <Check className="size-4" />
                  ) : show && isChosen && !isCorrect ? (
                    <X className="size-4" />
                  ) : (
                    String.fromCharCode(65 + i)
                  )}
                </span>
                {opt}
              </button>
            );
          })}

          {locked && (
            <div className="animate-fade-in rounded-lg border bg-muted/40 p-4 text-sm">
              <p className="mb-1 font-semibold">
                {selected === q.correct ? "Correct ✅" : "Not quite."}
              </p>
              <p className="text-muted-foreground">{q.explanation}</p>
            </div>
          )}

          {locked && (
            <div className="flex justify-end pt-1">
              <Button onClick={next}>
                {index + 1 >= total ? "See results" : "Next question"}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

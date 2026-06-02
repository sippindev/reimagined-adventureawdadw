import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  ShieldAlert,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import { knowledgeBase, kbCategories } from "@/data/knowledgeBase";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function Article({ article, read, onOpen }) {
  const [expanded, setExpanded] = useState(false);

  function toggle() {
    const next = !expanded;
    setExpanded(next);
    if (next) onOpen(article.id);
  }

  return (
    <Card className="overflow-hidden">
      <button
        onClick={toggle}
        className="flex w-full items-start gap-3 p-5 text-left transition-colors hover:bg-accent/40"
      >
        <BookOpen className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{article.title}</h3>
            {read && (
              <CheckCircle2 className="size-4 text-success" aria-label="Read" />
            )}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {article.summary}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Badge variant="outline">{article.category}</Badge>
            <Badge variant="secondary">{article.provider}</Badge>
          </div>
        </div>
        <ChevronDown
          className={cn(
            "mt-1 size-5 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-180"
          )}
        />
      </button>

      {expanded && (
        <CardContent className="animate-fade-in border-t bg-muted/20 pt-4">
          <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Steps
          </h4>
          <ol className="mb-4 space-y-2 text-sm">
            {article.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
            <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400">
              <ShieldAlert className="size-4" />
              Key policies
            </h4>
            <ul className="space-y-1.5 text-sm">
              {article.keyPolicies.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function KnowledgeBase() {
  const { readArticles, markArticleRead } = useProgress();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeBase.filter((a) => {
      const matchesCat = category === "All" || a.category === category;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.steps.join(" ").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the knowledge base… (e.g. password, spam, refund)"
          className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {kbCategories.map((c) => (
          <Button
            key={c}
            size="sm"
            variant={category === c ? "default" : "outline"}
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((a) => (
          <Article
            key={a.id}
            article={a}
            read={!!readArticles[a.id]}
            onOpen={markArticleRead}
          />
        ))}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No articles match your search.
          </p>
        )}
      </div>
    </div>
  );
}

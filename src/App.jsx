import { useState } from "react";
import {
  Headphones,
  Inbox,
  BookOpen,
  Brain,
  LayoutDashboard,
  PhoneCall,
  Moon,
  Sun,
  Sparkles,
  ArrowRight,
  Mic,
  ShieldCheck,
  MessageSquareHeart,
} from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TicketQueue from "@/features/TicketQueue";
import KnowledgeBase from "@/features/KnowledgeBase";
import Quiz from "@/features/Quiz";
import Dashboard from "@/features/Dashboard";
import VoiceCall from "@/features/VoiceCall";

const NAV = [
  { value: "call", label: "Voice Call", icon: PhoneCall },
  { value: "tickets", label: "Ticket Queue", icon: Inbox },
  { value: "kb", label: "Knowledge Base", icon: BookOpen },
  { value: "quiz", label: "Quiz", icon: Brain },
  { value: "dashboard", label: "Dashboard", icon: LayoutDashboard },
];

function Hero({ onStart }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-8 sm:p-12">
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative max-w-2xl">
        <Badge variant="secondary" className="mb-4 gap-1.5">
          <Sparkles className="size-3.5" />
          Train for your dream support job
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Become a confident{" "}
          <span className="text-primary">email support agent</span>
        </h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Take live practice calls — a customer talks to you out loud, you answer
          with your voice, and we transcribe it and tell you if you passed. Plus
          ticket drills, a knowledge base, and quizzes.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button size="lg" onClick={onStart}>
            Take a practice call
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Mic className="size-4 text-primary" /> Live voice calls
          </span>
          <span className="flex items-center gap-1.5">
            <MessageSquareHeart className="size-4 text-primary" /> Tone coaching
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-primary" /> Security playbooks
          </span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [tab, setTab] = useState("call");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Headphones className="size-5" />
            </div>
            <span className="hidden sm:inline">SupportDesk Academy</span>
          </div>

          <nav className="ml-auto">
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="h-10">
                {NAV.map((n) => (
                  <TabsTrigger key={n.value} value={n.value}>
                    <n.icon className="size-4" />
                    <span className="hidden md:inline">{n.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </Button>
        </div>
      </header>

      <main className="container space-y-8 py-8">
        <Hero onStart={() => setTab("call")} />

        <Tabs value={tab} onValueChange={setTab}>
          <TabsContent value="call">
            <SectionHeading
              title="Voice Practice Call"
              desc="Answer the call, listen to the customer speak, then talk back. We transcribe your reply and tell you if you Passed. (Chrome or Edge recommended.)"
            />
            <VoiceCall />
          </TabsContent>
          <TabsContent value="tickets">
            <SectionHeading
              title="Ticket Queue"
              desc="Pick a ticket, draft your reply, and get instant feedback against a model answer."
            />
            <TicketQueue />
          </TabsContent>
          <TabsContent value="kb">
            <SectionHeading
              title="Knowledge Base"
              desc="Study the playbooks before you handle tickets. Open an article to mark it read."
            />
            <KnowledgeBase />
          </TabsContent>
          <TabsContent value="quiz">
            <SectionHeading
              title="Knowledge Quiz"
              desc="Test your grasp of policy, tone, and troubleshooting. Aim for 70% to pass."
            />
            <Quiz />
          </TabsContent>
          <TabsContent value="dashboard">
            <SectionHeading
              title="Your Progress"
              desc="Track tickets handled, quiz scores, reading, and your daily streak."
            />
            <Dashboard />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t py-6">
        <div className="container text-center text-sm text-muted-foreground">
          SupportDesk Academy — a practice sandbox. Not affiliated with Yahoo,
          Google, or Microsoft. Built to help you land your dream job. 💜
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ title, desc }) {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  );
}

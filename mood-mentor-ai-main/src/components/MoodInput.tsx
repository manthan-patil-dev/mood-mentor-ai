import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const DEMO_TEXTS = [
  { label: "😊 Positive", text: "Just aced my Python exam! Team crushed hackathon prep!" },
  { label: "😔 Negative", text: "Feeling overwhelmed with deadlines, need a break." },
  { label: "😐 Neutral", text: "Weather is cloudy today, going for coffee." },
  { label: "🎉 Excited", text: "Can't believe we won the competition! So proud of our team!" },
];

interface MoodInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export default function MoodInput({ onAnalyze, isLoading }: MoodInputProps) {
  const [text, setText] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 md:p-8"
    >
      <h2 className="font-display text-xl font-semibold text-foreground mb-4">
        What's on your mind?
      </h2>

      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your journal entry or social post here..."
        className="min-h-[140px] bg-secondary/50 border-glass-border text-foreground placeholder:text-muted-foreground resize-none text-base focus:ring-2 focus:ring-primary/50 rounded-xl"
      />

      <div className="flex flex-wrap gap-2 mt-4">
        {DEMO_TEXTS.map((demo) => (
          <button
            key={demo.label}
            onClick={() => setText(demo.text)}
            className="px-3 py-1.5 text-sm rounded-full bg-secondary/80 text-secondary-foreground hover:bg-primary/20 hover:text-primary-foreground transition-colors border border-glass-border"
          >
            {demo.label}
          </button>
        ))}
      </div>

      <Button
        onClick={() => text.trim() && onAnalyze(text)}
        disabled={!text.trim() || isLoading}
        className="w-full mt-6 gradient-purple text-primary-foreground font-display font-semibold text-lg py-6 rounded-xl glow-purple hover:opacity-90 transition-opacity disabled:opacity-40"
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        ) : (
          <Sparkles className="w-5 h-5 mr-2" />
        )}
        {isLoading ? "Analyzing..." : "Analyze Mood"}
      </Button>
    </motion.div>
  );
}

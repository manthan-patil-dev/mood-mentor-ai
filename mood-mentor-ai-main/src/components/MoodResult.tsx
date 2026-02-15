import { motion } from "framer-motion";
import { Lightbulb, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface MoodData {
  label: string;
  confidence: number;
  advice: string[];
  summary: string;
  text: string;
  timestamp: string;
}

const MOOD_CONFIG: Record<string, { emoji: string; color: string; bg: string }> = {
  POSITIVE: { emoji: "😊👍", color: "text-green-400", bg: "bg-green-500/20" },
  NEGATIVE: { emoji: "😔💪", color: "text-orange-400", bg: "bg-orange-500/20" },
  NEUTRAL: { emoji: "😐✨", color: "text-blue-400", bg: "bg-blue-500/20" },
};

interface MoodResultProps {
  data: MoodData;
  history: MoodData[];
  onExport: () => void;
}

export default function MoodResult({ data, history, onExport }: MoodResultProps) {
  const config = MOOD_CONFIG[data.label] || MOOD_CONFIG.NEUTRAL;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="space-y-4"
    >
      {/* Mood Label */}
      <div className="glass-card p-6 text-center">
        <div className="text-5xl mb-3">{config.emoji}</div>
        <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold ${config.bg} ${config.color}`}>
          {data.label}
        </div>
        <p className="text-muted-foreground mt-3 text-sm">{data.summary}</p>

        {/* Confidence Bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Confidence</span>
            <span>{data.confidence}%</span>
          </div>
          <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${data.confidence}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full gradient-purple rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Advice */}
      <div className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-accent" />
          Personalized Advice
        </h3>
        <div className="space-y-3">
          {data.advice.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="flex items-start gap-3 p-3 bg-secondary/40 rounded-xl"
            >
              <span className="text-primary font-bold mt-0.5">{i + 1}.</span>
              <p className="text-secondary-foreground text-sm">{tip}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Export */}
      {history.length > 0 && (
        <Button
          onClick={onExport}
          variant="outline"
          className="w-full border-glass-border text-muted-foreground hover:text-foreground hover:bg-secondary/50"
        >
          <Download className="w-4 h-4 mr-2" />
          Save Mood Log (CSV) · {history.length} entries
        </Button>
      )}
    </motion.div>
  );
}

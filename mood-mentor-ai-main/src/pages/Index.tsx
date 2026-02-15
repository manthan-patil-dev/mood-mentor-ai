import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Brain } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import MoodInput from "@/components/MoodInput";
import MoodResult, { type MoodData } from "@/components/MoodResult";
import MoodChart from "@/components/MoodChart";
import TeamFooter from "@/components/TeamFooter";

export default function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MoodData | null>(null);
  const [history, setHistory] = useState<MoodData[]>([]);

  const analyzeMood = useCallback(async (text: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-mood", {
        body: { text },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const moodData: MoodData = {
        label: data.label,
        confidence: data.confidence,
        advice: data.advice,
        summary: data.summary,
        text,
        timestamp: new Date().toISOString(),
      };

      setResult(moodData);
      setHistory((prev) => [...prev, moodData]);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to analyze mood. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const exportCSV = useCallback(() => {
    const header = "Timestamp,Text,Mood,Confidence,Summary,Advice\n";
    const rows = history
      .map(
        (h) =>
          `"${h.timestamp}","${h.text.replace(/"/g, '""')}","${h.label}",${h.confidence},"${h.summary}","${h.advice.join(" | ")}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mood_log.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Mood log exported!");
  }, [history]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] animate-float" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 max-w-xl mx-auto px-4 pt-12 md:pt-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl gradient-purple flex items-center justify-center glow-purple">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold gradient-text">
              MoodMentor AI
            </h1>
          </div>
          <p className="text-muted-foreground text-base">
            Paste your text. Get instant mood analysis & personalized advice.
          </p>
        </motion.div>

        {/* Input */}
        <MoodInput onAnalyze={analyzeMood} isLoading={isLoading} />

        {/* Results */}
        {result && (
          <div className="mt-6">
            <MoodResult data={result} history={history} onExport={exportCSV} />
          </div>
        )}

        {/* Chart */}
        <div className="mt-6">
          <MoodChart history={history} />
        </div>

        {/* Footer */}
        <TeamFooter />
      </div>
    </div>
  );
}

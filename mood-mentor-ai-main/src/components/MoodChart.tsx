import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { MoodData } from "@/components/MoodResult";

const MOOD_COLORS: Record<string, string> = {
  POSITIVE: "#4ade80",
  NEGATIVE: "#fb923c",
  NEUTRAL: "#60a5fa",
};

interface MoodChartProps {
  history: MoodData[];
}

export default function MoodChart({ history }: MoodChartProps) {
  if (history.length < 2) return null;

  const chartData = history.map((h, i) => ({
    name: `#${i + 1}`,
    confidence: h.confidence,
    label: h.label,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6"
    >
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Mood History
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" stroke="hsl(270, 15%, 55%)" fontSize={12} />
          <YAxis domain={[0, 100]} stroke="hsl(270, 15%, 55%)" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: "hsl(270, 25%, 12%)",
              border: "1px solid hsl(270, 30%, 22%)",
              borderRadius: "8px",
              color: "hsl(270, 20%, 90%)",
            }}
          />
          <Bar dataKey="confidence" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={MOOD_COLORS[entry.label] || MOOD_COLORS.NEUTRAL} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

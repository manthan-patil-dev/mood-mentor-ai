import { Heart } from "lucide-react";

const TEAM = [
  "Manthan Patil",
  "Yash Mhatre",
  "Sahil Khan",
  "Harshal Deorukhakar",
];

export default function TeamFooter() {
  return (
    <footer className="mt-12 pb-8 text-center">
      <div className="glass-card inline-block px-6 py-4 mx-auto">
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1.5 mb-2">
          Built with <Heart className="w-3.5 h-3.5 text-destructive fill-destructive" /> for Next Byte Hacks 2026
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          {TEAM.map((name) => (
            <span key={name} className="text-xs text-muted-foreground/80 font-medium">
              {name}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

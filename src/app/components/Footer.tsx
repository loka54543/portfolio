import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/70 text-center md:text-left">
            © 2026 Malak Mohamed Ali. All rights reserved.
          </p>
          <p className="text-foreground/70 flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" />{" "}
            using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

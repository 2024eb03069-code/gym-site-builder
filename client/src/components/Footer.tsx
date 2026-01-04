import { Diamond } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <Diamond className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">
              Diamond Gym
            </span>
          </div>
          <p
            className="text-sm text-muted-foreground"
            data-testid="text-copyright"
          >
            &copy; {new Date().getFullYear()} Diamond Gym – All Rights Reserved
          </p>
          <p className="text-xs text-muted-foreground" data-testid="text-tagline">
            Designed for local fitness growth
          </p>
        </div>
      </div>
    </footer>
  );
}

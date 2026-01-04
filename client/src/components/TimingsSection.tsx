import { Card, CardContent } from "@/components/ui/card";
import { Clock, Sun, Moon } from "lucide-react";

export default function TimingsSection() {
  return (
    <section id="timings" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-timings-heading"
          >
            Gym Timings
          </h2>
          <p className="text-muted-foreground">
            Choose your preferred workout time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Card className="border-primary/20" data-testid="card-timing-morning">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                <Sun className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Morning Session
              </h3>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-lg font-medium">6:00 AM – 10:00 AM</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20" data-testid="card-timing-evening">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
                <Moon className="h-8 w-8 text-indigo-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Evening Session
              </h3>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-lg font-medium">4:00 PM – 10:00 PM</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

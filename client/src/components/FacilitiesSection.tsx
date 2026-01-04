import { Card, CardContent } from "@/components/ui/card";
import {
  Dumbbell,
  Target,
  Sparkles,
  Users,
  HeartHandshake,
} from "lucide-react";

const facilities = [
  {
    icon: Dumbbell,
    title: "Modern Gym Equipment",
    description: "State-of-the-art machines and free weights for all exercises",
  },
  {
    icon: Target,
    title: "Strength & Weight Training",
    description: "Dedicated zones for powerlifting and bodybuilding",
  },
  {
    icon: Sparkles,
    title: "Clean & Hygienic Environment",
    description: "Sanitized equipment and well-maintained facilities",
  },
  {
    icon: Users,
    title: "For All Fitness Levels",
    description: "Suitable for beginners and advanced users alike",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Atmosphere",
    description: "Supportive community to keep you motivated",
  },
];

export default function FacilitiesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-facilities-heading"
          >
            Why Choose Diamond Gym
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our premium facilities and services
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <Card
              key={facility.title}
              className="hover-elevate cursor-default"
              data-testid={`card-facility-${index}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <facility.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

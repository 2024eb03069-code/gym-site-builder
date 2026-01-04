import { Dumbbell, Target, Users } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold text-foreground mb-8"
          data-testid="text-about-heading"
        >
          About Diamond Gym
        </h2>
        <p
          className="text-lg text-muted-foreground leading-relaxed mb-12"
          data-testid="text-about-content"
        >
          Diamond Gym is a fully equipped fitness center in Sasaram dedicated to
          helping you build strength, stamina, and confidence. Whether you are a
          beginner or an experienced lifter, our gym provides the right
          environment and equipment to achieve your fitness goals.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Dumbbell className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Modern Equipment
            </h3>
            <p className="text-muted-foreground text-sm">
              State-of-the-art machines and free weights
            </p>
          </div>
          <div className="flex flex-col items-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Goal Focused
            </h3>
            <p className="text-muted-foreground text-sm">
              Training programs for every fitness level
            </p>
          </div>
          <div className="flex flex-col items-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Community
            </h3>
            <p className="text-muted-foreground text-sm">
              Supportive and motivating atmosphere
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

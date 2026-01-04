import { Button } from "@/components/ui/button";
import { Phone, CreditCard } from "lucide-react";
import heroImage from "@assets/generated_images/modern_gym_interior.png";

export default function HeroSection() {
  const scrollToPlans = () => {
    const element = document.querySelector("#plans");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-16">
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight"
          data-testid="text-hero-heading"
        >
          Diamond Gym – Build Your Strength, Shape Your Future
        </h1>
        <p
          className="text-xl sm:text-2xl text-gray-200 mb-10 font-medium"
          data-testid="text-hero-subheading"
        >
          Best fitness & strength training gym in Sasaram
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => window.open("tel:8340642760")}
            data-testid="button-hero-call"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            onClick={scrollToPlans}
            data-testid="button-hero-membership"
          >
            <CreditCard className="h-5 w-5 mr-2" />
            Get Membership
          </Button>
        </div>
      </div>
    </section>
  );
}

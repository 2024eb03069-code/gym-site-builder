import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Diamond } from "lucide-react";

const plans = [
  {
    name: "Bronze",
    duration: "1 Month",
    price: 1600,
    originalPrice: null,
    discount: null,
    featured: false,
  },
  {
    name: "Silver",
    duration: "3 Months",
    price: 4080,
    originalPrice: 4800,
    discount: 15,
    featured: false,
  },
  {
    name: "Gold",
    duration: "6 Months",
    price: 7200,
    originalPrice: 9600,
    discount: 25,
    featured: false,
  },
  {
    name: "Diamond",
    duration: "12 Months",
    price: 12480,
    originalPrice: 19200,
    discount: 35,
    featured: true,
  },
];

const features = [
  "Full gym access",
  "Modern equipment",
  "Locker facilities",
  "Expert guidance",
];

export default function MembershipSection() {
  const handleJoinNow = (planName: string) => {
    window.open("tel:8340642760");
    console.log(`Join Now clicked for ${planName} plan`);
  };

  return (
    <section id="plans" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-plans-heading"
          >
            Membership Plans
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${
                plan.featured
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border"
              }`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.discount && (
                <Badge
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  variant="default"
                >
                  {plan.discount}% OFF
                </Badge>
              )}
              {plan.featured && (
                <div className="absolute -top-3 right-4">
                  <Diamond className="h-6 w-6 text-primary fill-primary" />
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{plan.duration}</p>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  {plan.originalPrice && (
                    <p className="text-sm text-muted-foreground line-through">
                      ₹{plan.originalPrice.toLocaleString("en-IN")}
                    </p>
                  )}
                  <p className="text-3xl font-black text-foreground">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </p>
                </div>
                <ul className="space-y-2 mb-6 text-left">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                  onClick={() => handleJoinNow(plan.name)}
                  data-testid={`button-join-${plan.name.toLowerCase()}`}
                >
                  Join Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

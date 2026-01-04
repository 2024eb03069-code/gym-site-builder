import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Navigation } from "lucide-react";

export default function ContactSection() {
  const handleCall = () => {
    window.open("tel:8340642760");
  };

  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/dir//Sasaram,+Bihar+821115",
      "_blank"
    );
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-contact-heading"
          >
            Contact Us
          </h2>
          <p className="text-muted-foreground">
            Ready to transform your fitness? Get in touch with us today
          </p>
        </div>

        <Card className="max-w-xl mx-auto" data-testid="card-contact">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone Number</p>
                  <a
                    href="tel:8340642760"
                    className="text-xl font-bold text-foreground hover:text-primary transition-colors"
                    data-testid="link-phone"
                  >
                    8340642760
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold text-foreground">
                    Sasaram, Bihar
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={handleCall}
                  data-testid="button-contact-call"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1"
                  onClick={handleDirections}
                  data-testid="button-contact-directions"
                >
                  <Navigation className="h-5 w-5 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

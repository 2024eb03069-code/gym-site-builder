import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function LocationSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-location-heading"
          >
            Our Location
          </h2>
          <p className="text-muted-foreground">
            Visit us and start your fitness journey today
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card data-testid="card-address">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    Diamond Gym
                  </h3>
                  <address className="not-italic text-muted-foreground leading-relaxed">
                    Hasnu Market, Grand Trunk Rd,
                    <br />
                    Above The ICICI Bank,
                    <br />
                    Khilanganj, Laxkariganj,
                    <br />
                    Sasaram, Bihar – 821115
                  </address>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-lg overflow-hidden border border-border h-64 lg:h-auto min-h-[250px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.4!2d84.03!3d24.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSasaram%2C%20Bihar!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Diamond Gym Location"
              data-testid="map-embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Calculator, Users, ClipboardList, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";

const services = [
  {
    icon: Calculator,
    name: "Bookkeeping",
    description: "Bookkeeping services for farm labour contractors."
  },
  {
    icon: Users,
    name: "Payroll",
    description: "Payroll services for farm labour contractors."
  },
  {
    icon: ClipboardList,
    name: "Admin",
    description: "Admin services for farm labour contractors."
  }
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    name: service.name,
    description: `${service.name} services for farm labour contractors in Bonnievale and surrounding towns.`,
    serviceType: service.name,
    areaServed: "Bonnievale and surrounding towns",
    provider: {
      "@type": "Organization",
      name: "Women of Worth Projects",
      url: "https://womenofworthprojects.co.za"
    },
    url: "https://womenofworthprojects.co.za/services"
  }))
};

export default function Services() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Bookkeeping, Payroll and Admin Services"
        description="Women of Worth Projects offers bookkeeping, payroll and admin services for farm labour contractors in Bonnievale and surrounding towns."
        keywords="bookkeeping, payroll, admin services, farm labour contractors, Bonnievale"
        canonicalPath="/services"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-background via-card to-accent/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,hsl(var(--primary)/0.06),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4" data-testid="text-services-label">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground leading-tight mb-6" data-testid="text-services-heading">
              Bookkeeping, Payroll and Admin Services
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Women of Worth Projects offers bookkeeping, payroll and admin services
              for farm labour contractors in Bonnievale and surrounding towns.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4" data-testid="text-services-list-heading">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
              <span>Serving farm labour contractors in Bonnievale and surrounding towns.</span>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.name} className="group hover-elevate border-border bg-card" data-testid={`card-service-${service.name.toLowerCase()}`}>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4 group-hover:bg-primary/15 transition-colors">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-2" data-testid={`text-service-name-${service.name.toLowerCase()}`}>
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
            For enquiries about our bookkeeping, payroll and admin services,
            please contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-services-contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

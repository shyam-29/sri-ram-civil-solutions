import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!service) return <NotFound />;

  const ServiceIcon = service.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="bg-secondary pt-28 pb-12 text-secondary-foreground md:pt-36 md:pb-16">
          <div className="container mx-auto px-4">
            <Link to="/#services" className="mb-8 inline-flex items-center gap-2 font-body text-sm text-secondary-foreground/70 transition-colors hover:text-primary">
              <ArrowLeft size={16} /> All services
            </Link>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-primary">SRI RAM · Our services</p>
                <h1 className="font-display text-3xl font-bold md:text-5xl">{service.title}</h1>
                <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-secondary-foreground/75 md:text-lg">{service.desc}</p>
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary md:h-24 md:w-24">
                <ServiceIcon size={42} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
            <div>
              <p className="font-body text-sm font-semibold uppercase tracking-[0.18em] text-primary">What’s included</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">A clear plan for your project</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 border-b border-border pb-4 font-body text-foreground">
                    <Check className="mt-0.5 shrink-0 text-primary" size={19} />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="border-l-2 border-primary pl-6 lg:pl-8">
              <div className="flex items-center gap-2 font-body text-sm font-semibold text-primary">
                <MapPin size={17} /> Service locations
              </div>
              <p className="mt-3 font-display text-2xl font-semibold text-foreground">Jharsuguda, Sambalpur & Sundargarh</p>
              <p className="mt-3 font-body leading-relaxed text-muted-foreground">Talk with ER. Satendra Prasad about your requirements and the next step for your project.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild>
                  <a href="tel:+919521863833"><Phone size={16} /> Call SRI RAM</a>
                </Button>
                <Button asChild variant="outline">
                  <a href={`https://wa.me/919521863833?text=${encodeURIComponent(`Hello, I am interested in ${service.title}.`)}`} target="_blank" rel="noreferrer">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                </Button>
              </div>
              <Link to="/#contact" className="mt-5 inline-flex items-center gap-2 font-body text-sm font-semibold text-primary hover:underline">
                More contact details <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServiceDetail;
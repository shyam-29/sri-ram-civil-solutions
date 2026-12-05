import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setActiveImage(0);
  }, [slug]);

  if (!project) return <NotFound />;

  const showPrevious = () => {
    setActiveImage((current) => (current - 1 + project.gallery.length) % project.gallery.length);
  };
  const showNext = () => {
    setActiveImage((current) => (current + 1) % project.gallery.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="bg-secondary pt-28 pb-10 text-secondary-foreground md:pt-36 md:pb-12">
          <div className="container mx-auto px-4">
            <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 font-body text-sm text-secondary-foreground/70 transition-colors hover:text-primary">
              <ArrowLeft size={16} /> Featured projects
            </Link>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-primary">{project.category} project</p>
                <h1 className="font-display text-3xl font-bold md:text-5xl">{project.title}</h1>
              </div>
              <p className="flex items-center gap-2 font-body text-secondary-foreground/75">
                <MapPin size={17} className="text-primary" /> {project.location}, Odisha
              </p>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-md bg-muted">
              <img
                src={project.gallery[activeImage]}
                alt={`${project.title} in ${project.location}, image ${activeImage + 1}`}
                className="aspect-[4/3] w-full object-cover md:aspect-[16/8]"
              />
              <Button
                type="button"
                size="icon"
                variant="secondary"
                aria-label="Previous project image"
                onClick={showPrevious}
                className="absolute left-3 top-1/2 -translate-y-1/2 shadow-lg md:left-5"
              >
                <ArrowLeft />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                aria-label="Next project image"
                onClick={showNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 shadow-lg md:right-5"
              >
                <ArrowRight />
              </Button>
              <div className="absolute bottom-3 right-3 rounded-sm bg-secondary/90 px-3 py-1 font-body text-xs text-secondary-foreground md:bottom-5 md:right-5">
                {activeImage + 1} / {project.gallery.length}
              </div>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2" aria-label="Project images">
              {project.gallery.map((image, index) => (
                <Button
                  key={image}
                  type="button"
                  variant="ghost"
                  aria-label={`Show project image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-28 shrink-0 overflow-hidden rounded-md border p-0 md:h-24 md:w-36 ${activeImage === index ? "border-primary ring-2 ring-ring" : "border-border"}`}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </Button>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl font-body leading-relaxed text-muted-foreground">
                Explore this {project.category.toLowerCase()} project in {project.location}. Contact SRI RAM to discuss a project in your area.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <a href="tel:+919521863833"><Phone size={16} /> Call SRI RAM</a>
                </Button>
                <Button asChild variant="outline">
                  <a href={`https://wa.me/919521863833?text=${encodeURIComponent(`Hello, I would like to discuss a ${project.category.toLowerCase()} project in ${project.location}.`)}`} target="_blank" rel="noreferrer">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProjectDetail;
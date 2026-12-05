import { ArrowUpRight, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-primary font-body font-semibold tracking-[0.2em] uppercase text-sm mb-2">Our Work</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group relative rounded-lg overflow-hidden"
              aria-label={`View ${project.title} project in ${project.location}`}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent flex flex-col justify-end p-6">
                <span className="font-body text-primary text-xs font-semibold uppercase tracking-wider">{project.category}</span>
                <h3 className="font-display font-semibold text-xl text-secondary-foreground">{project.title}</h3>
                <p className="font-body text-secondary-foreground/60 text-sm">{project.location}</p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-primary-foreground">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-gold">
                  <Eye className="text-primary-foreground" size={24} />
                  </div>
                  <span className="flex items-center gap-1 font-body text-sm font-semibold">View project <ArrowUpRight size={16} /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

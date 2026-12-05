import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import projJh2 from "@/assets/project-jharsuguda-2.jpg";
import projJh3 from "@/assets/project-jharsuguda-3.jpg";
import projSm2 from "@/assets/project-sambalpur-2.jpg";
import projSm3 from "@/assets/project-sambalpur-3.jpg";
import projSu3 from "@/assets/project-sundargarh-3.jpg";

export const projects = [
  { slug: "modern-residential-villa-jharsuguda", img: project1, title: "Modern Residential Villa", location: "Jharsuguda", category: "Residential", gallery: [project1, projJh2, projJh3] },
  { slug: "commercial-complex-sambalpur", img: project2, title: "Commercial Complex", location: "Sambalpur", category: "Commercial", gallery: [project2, projSm2, projSm3] },
  { slug: "luxury-villa-with-pool-sundargarh", img: project3, title: "Luxury Villa with Pool", location: "Sundargarh", category: "Residential", gallery: [project3, projSu3, project6] },
  { slug: "industrial-warehouse-jharsuguda", img: project4, title: "Industrial Warehouse", location: "Jharsuguda", category: "Industrial", gallery: [project4, projJh2, project1] },
  { slug: "heritage-home-renovation-sambalpur", img: project5, title: "Heritage Home Renovation", location: "Sambalpur", category: "Renovation", gallery: [project5, projSm2, project2] },
  { slug: "multi-story-apartments-sundargarh", img: project6, title: "Multi-Story Apartments", location: "Sundargarh", category: "Residential", gallery: [project6, projSu3, project3] },
];
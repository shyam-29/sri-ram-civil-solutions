import { Building2, Home, Ruler, HardHat, PaintBucket, Sun } from "lucide-react";

export const services = [
  {
    slug: "residential-construction",
    icon: Home,
    title: "Residential Construction",
    desc: "Custom homes, villas, and apartments built to your specifications with premium quality materials.",
    details: ["Individual Houses & Duplexes", "Multi-story Apartments", "Vastu-compliant Designs", "Earthquake Resistant Structures"],
  },
  {
    slug: "commercial-construction",
    icon: Building2,
    title: "Commercial Construction",
    desc: "Office buildings, retail spaces, and warehouses designed for functionality and aesthetics.",
    details: ["Shopping Complexes & Malls", "Office Buildings & IT Parks", "Hotels & Restaurants", "Showrooms & Retail Outlets"],
  },
  {
    slug: "planning-and-designing",
    icon: Ruler,
    title: "Planning & Designing",
    desc: "Modern architectural planning, structural design, and 3D visualization for your dream project.",
    details: ["2D & 3D Floor Plans", "Structural Engineering Drawings", "3D Walkthrough & Renders", "Government Approval Drawings"],
  },
  {
    slug: "project-management",
    icon: HardHat,
    title: "Project Management",
    desc: "End-to-end project management ensuring on-time delivery and budget compliance.",
    details: ["Site Supervision & Monitoring", "Cost Estimation & Budgeting", "Labour & Material Management", "Quality Assurance & Control"],
  },
  {
    slug: "interior-design",
    icon: PaintBucket,
    title: "Interior Design",
    desc: "Transform your space with our expert interior design and finishing services.",
    details: ["Modular Kitchen & Wardrobes", "False Ceiling & Lighting", "Flooring & Wall Treatments", "Furniture & Decor Planning"],
  },
  {
    slug: "solar-energy-solutions",
    icon: Sun,
    title: "Solar Energy Solutions",
    desc: "Sustainable solar panel installation for residential and commercial properties to reduce energy costs.",
    details: ["Rooftop Solar Systems", "Solar Water Heaters", "Net Metering Setup", "Government Subsidy Assistance"],
  },
];
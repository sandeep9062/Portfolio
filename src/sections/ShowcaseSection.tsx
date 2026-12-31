"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  url: string;
  domain: string;
  tags?: string[];
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: "PropertyBulbul",
    subtitle: "Real estate listing platform",
    description:
      "A fast, user-friendly experience for browsing and posting property listings.",
    image: "/images/projects/project-propertybulbul.png",
    url: "https://propertybulbul.com/",
    domain: "propertybulbul.com",
    tags: [
      "Next.js",
      "Express",
      "Tailwind CSS",
      "Nodejs",
      "MongoDB",
      "Cloudinary",
      "Zod",
    ],
    featured: true,
  },
  {
    title: "Fanlite",
    subtitle:
      "A platform where Creators can sell their digital content and fans can buy it.",
    description:
      "A platform for creators to sell their digital content and for fans to purchase it, providing a marketplace for exclusive content.",
    image: "/images/projects/project-fanlite.png",
    url: "https://fanlite.vercel.app/",
    domain: "fanlite.vercel.app",

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Razorpay",
      "Socket.io",
      "Zod",
      "Docker",
    ],
  },
  {
    title: "Dental Tourism Clinics India",
    subtitle:
      "dental tourism and clinic platform with multivendor marketplace ",
    description:
      "A platform for dental tourism and clinics, allowing users to find and book dental services in India.",
    image: "/images/projects/project-dental-tourism-india.png",
    url: "https://dentaltourismclinicsindia.com/",
    domain: "dentaltourismclinicsindia.com",
    tags: [
      "Next.js",
      "Express",
      "Nodejs",
      "Tailwind CSS",
      "MongoDB",
      "Cloudinary",
    ],
    featured: true,
  },

  {
    title: "Green Card Cases",
    subtitle: "Immigration case management platform",
    description:
      "A platform for managing immigration cases and help law firms. It provides tools for tracking case progress, managing documents, and communicating with clients.",
    image: "/images/projects/project-green-card-cases.png",
    url: "https://lawfirm-mu-two.vercel.app/",
    domain: "lawfirm-mu-two.vercel.app",

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Fastify",
      "Python",
      "FastAPI",
      "Zod",
      "TanStack Query",
      "Docker",
    ],
  },

  {
    title: "InkofMemories",
    subtitle: "printing and gifting platform, multivendor marketplace",
    description:
      "platform for printing and gifting, allowing users to create personalized gifts and print materials.",
    image: "/images/projects/project-inkofmemories.png",
    url: "https://inkofmemories.com/",
    domain: "inkofmemories.com",
    tags: [
      "Next.js",
      "Express",
      "Nodejs",
      "Tailwind CSS",
      "MongoDB",
      "Cloudinary",
      "Zod",
    ],
    featured: true,
  },

  {
    title: "Green Card Cases",
    subtitle: "Immigration case management platform",
    description:
      "A platform for managing immigration cases and help law firms. It provides tools for tracking case progress, managing documents, and communicating with clients.",
    image: "/images/projects/project-green-card-cases.png",
    url: "https://lawfirm-mu-two.vercel.app/",
    domain: "lawfirm-mu-two.vercel.app",

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Fastify",
      "Python",
      "FastAPI",
      "Zod",
      "TanStack Query",
      "Docker",
    ],
  },

  {
    title: "Pharma Audit",
    subtitle: "Pharma inspection readiness platform",
    description:
      "A demo platform designed to help small pharma manufacturers organise SOPs, training records and problem logs, and spot gaps before an inspection.",
    image: "/images/projects/project-pharma-audit.png",
    url: "https://your-pharma-audit-url.vercel.app/",
    domain: "your-pharma-audit-url.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "PAWS & WHISKERS",
    subtitle: "Pet Supplies & E-commerce",
    description:
      "A modern pet supplies e-commerce platform for dogs and cats. Customers can explore and shop for pet food, treats, toys, grooming products, beds, and accessories. The platform also offers online appointment booking for pet grooming, veterinary check-ups, and vaccinations.",
    image: "/images/projects/project-paws-whiskers.png",
    url: "https://pawswhiskers.vercel.app/",
    domain: "pawswhiskers.vercel.app",

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce",
      "Responsive Design",
    ],
  },
  {
    title: "DAFFODIL BAKERY",
    subtitle: "Bakery & Online Ordering",
    description:
      "A modern bakery e-commerce platform where customers can explore and order freshly baked cakes, cupcakes, breads, pastries, cookies, and donuts. It features product categories, best-selling items, daily fresh-bake listings, custom cake design requests, and online ordering for convenient bakery shopping.",
    image: "/images/projects/project-daffodil-bakery.png",
    url: "https://daffodilbakery.vercel.app/",
    domain: "daffodilbakery.vercel.app",

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce",
      "Responsive Design",
    ],
  },

  {
    title: "LetzWheelz",
    subtitle:
      "A platform for renting cars, allowing users to list their vehicles and connect with potential buyers.",
    description:
      "A platform for renting cars, allowing users to list their vehicles and connect with potential buyers. It provides a convenient way for car owners to earn income and for renters to find suitable vehicles.",
    image: "/images/projects/project-letzwheelz.png",
    url: "https://letzwheelz.vercel.app/",
    domain: "letzwheelz.vercel.app",
    tags: [
      "Next.js",
      "Express",
      "Nodejs",
      "Tailwind CSS",
      "MongoDB",
      "Cloudinary",
      "Zod",
    ],
    featured: true,
  },
  {
    title: "Likhai Assignment Help Platform",
    subtitle: "Assignment help platform for students and professionals",
    description:
      "A platform for students and professionals to get help with their assignments. It connects users with experts in various fields for academic assistance.",
    image: "/images/projects/project-likhai-assignment-help.png",
    url: "https://puhub.vercel.app/",
    domain: "https://puhub.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "Nodejs", "Express", "Zod"],
    featured: true,
  },

  {
    title: "Post Marker AI",
    subtitle: "AI-powered social media post generator",
    description:
      "Generate engaging social media posts with AI assistance.Send posts on whatsapp, email, or download them for later use.",
    image: "/images/projects/project-postmark-ai.png",
    url: "https://post-maker-ai.vercel.app/",
    domain: "postmark.com",
    tags: ["Next.js", "React", "Zod"],
    featured: true,
  },

  {
    title: "Asset Flow AI",
    subtitle:
      "Provide audio video images from copyright free sources for given video script  ",
    description:
      "A platform that provides audio, video, and images from copyright-free sources based on a given video script.",
    image: "/images/projects/project-asset-flow-ai.png",
    url: "https://assetflow-web.vercel.app/",
    domain: "assetflow-web.vercel.app/",
    tags: [
      "Next.js",
      "AWS S3",
      "AWS lambda",
      "AWS Microservices",
      "AWS SQS",
      "AWS SNS",
      "Tailwind CSS",
      "Zod",
    ],
    featured: true,
  },
  {
    title: "Social MatchMate Flutter App",
    subtitle:
      "a matchmaker platform for people having similar schedule and interests",
    description:
      " A mobile application built with Flutter that connects users based on shared schedules and interests, facilitating meaningful connections.",
    image: "/images/projects/project-social-matchmate-app.png",
    url: " https://play.google.com/store/apps/details?id=com.socialmatchmate.app",
    domain: "play.google.com/store/apps/details?id=com.socialmatchmate.app",
    tags: ["Flutter", "Firebase", "Dart", "Nodejs", "Express"],
    featured: true,
  },

  {
    title: "VermiGrows",
    subtitle: "AI-powered e-commerce store",
    description:
      "ML-assisted shopping experience for a sustainable goods store.",
    image: "/images/projects/project-vermigrows.png",
    url: "https://vermigrows-client.vercel.app/",
    domain: "vermigrows-client.vercel.app",
    tags: ["Next.js", "Express.js", "AI/ML", "Tailwind CSS"],
    featured: true,
  },
  {
    title: "Post a Requirement",
    subtitle: "Requirement intake flow",
    description: "Streamlined form for posting new property requirements.",
    image: "/images/projects/project-post-requirement.png",
    url: "https://www.propertybulbul.com/post-requirement",
    domain: "propertybulbul.com/post-requirement",
    tags: ["Next.js", "Tailwind CSS"],
  },

  {
    title: "MedAssist",
    subtitle: "AI voice consultation",
    description: "Voice-driven medical consultation platform powered by Vapi.",
    image: "/images/projects/project-medassist.png",
    url: "https://med-assist-omega.vercel.app/",
    domain: "med-assist-omega.vercel.app",
    tags: ["Next.js", "Vapi", "AI"],
  },
  {
    title: "Anime Arena",
    subtitle: "Anime game platform",
    description:
      "A platform for anime enthusiasts to play games and engage with the community.",
    image: "/images/projects/project-anime-arena.png",
    url: "https://anime-dun-eight.vercel.app/",
    domain: "anime-dun-eight.vercel.app",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "Wolf Grapes Cocktail",
    subtitle:
      "A threejs based web application for creating and sharing cocktails",
    description:
      "A web application that allows users to create and share cocktails using a 3D interface built with Three.js.",
    image: "/images/projects/project-cocktail.png",
    url: "https://wolf-grapes.vercel.app/",
    domain: "wolf-grapes.vercel.app",
    tags: ["Vite", "Reactjs", "Three.js"],
  },
  {
    title: "Date Fun web app",
    subtitle: "A web app for planning fun dates and activities",
    description:
      "A web application that helps users plan fun dates and activities, providing suggestions and ideas for memorable experiences.",
    image: "/images/projects/project-date-fun-web-app.png",
    url: "https://date-crax.vercel.app/",
    domain: "https://date-crax.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "Nodejs", "Express"],
    featured: true,
  },

  {
    title: "Drawing Sketch Board",
    subtitle: "A drawing and sketching web application. ",
    description:
      "A web application that allows users to draw and sketch using various tools and features, providing a creative platform for artists and hobbyists.",
    image: "/images/projects/project-drawing-sketch-board.png",
    url: "https://drawing-project-opal.vercel.app",
    domain: "drawing-project-opal.vercel.app",
    tags: ["Next.js", "React", "Tailwind CSS", "Nodejs", "Express"],
    featured: true,
  },
];

const AppShowcase = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const addCardRef = (el: HTMLAnchorElement | null) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.out" },
      );

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: (index % 3) * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=80",
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected work and projects"
      className="app-showcase"
    >
      <div className="app-showcase__inner">
        <p className="app-showcase__eyebrow">~/selected-work</p>
        <h2 className="app-showcase__heading">Things I&apos;ve shipped</h2>
        <p className="sr-only">
          Selected web development projects by Sandeep Saini, including
          PropertyBulbul, InkofMemories, VermiGrows and client work built with
          Next.js, React, Node.js and Flutter.
        </p>

        <div className="showcase-grid">
          {PROJECTS.map((project, index) => (
            <a
              key={project.title}
              ref={addCardRef}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — ${project.subtitle}. Opens in a new tab.`}
              className={`showcase-card ${
                project.featured ? "showcase-card--featured" : ""
              }`}
            >
              <div className="showcase-card__frame">
                <div className="showcase-card__chrome" aria-hidden="true">
                  <span className="dot dot--red" />
                  <span className="dot dot--yellow" />
                  <span className="dot dot--green" />
                  <span className="showcase-card__url">{project.domain}</span>
                </div>
                <div className="showcase-card__image-wrapper">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle} interface preview`}
                    className="showcase-card__image"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="showcase-card__overlay" aria-hidden="true">
                    <span className="showcase-card__visit">Visit site ↗</span>
                  </div>
                </div>
              </div>

              <div className="showcase-card__body">
                <h3 className="showcase-card__title">{project.title}</h3>
                {project.subtitle && (
                  <p className="showcase-card__subtitle">{project.subtitle}</p>
                )}
                {project.description && (
                  <p className="showcase-card__description">
                    {project.description}
                  </p>
                )}
                {project.tags && (
                  <ul className="showcase-card__tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="showcase-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;

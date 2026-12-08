import {
  ArrowRight,
  ExternalLink,
  GitBranchIcon,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Shop Cart",
    description:
      "Next.js e-commerce website using sanity for fetchings and motion for animations.",
    image: "/projects/shop-cart.PNG",
    tags: ["React", "Next.js", "Tailwind", "Sanity", "Motion"],
    demoUrl: "https://nextjs-e-commerce-one-steel.vercel.app",
    githubUrl: "https://github.com/toffly/nextjs-e-commerce",
  },
  {
    id: 2,
    title: "Quick Cart",
    description:
      "Full-stack e-commerce web app built with React, Express, Prisma, and PostgreSQL.",
    image: "/projects/quick-cart.PNG",
    tags: ["React", "PostgreSQL", "Tailwind", "Express", "Node.js", "Prisma"],
    demoUrl: "https://quick-cart-jade-omega.vercel.app",
    githubUrl: "https://github.com/toffly/QuickCart",
  },
  {
    id: 3,
    title: "Signalis Stock Tracker",
    description:
      "Track real-time stock prices, get personalized alerts and explore detailed company insights.",
    image: "/projects/signalist.PNG",
    tags: ["React", "Tailwind", "MongoDB", "Inngest", "Tailwind"],
    demoUrl: "https://quick-cart-jade-omega.vercel.app",
    githubUrl: "https://github.com/toffly/QuickCart",
  },
  {
    id: 4,
    title: "Dev Events Hub",
    description: "Nextjs blog types websites with Mongodb Database",
    image: "/projects/dev-events.PNG",
    tags: ["React", "Next.js", "Tailwind", "MongoDB", "Cloudinary"],
    demoUrl: "https://dev-events-nextjs-16-tan.vercel.app",
    githubUrl: "https://github.com/toffly/dev-events-nextjs-16",
  },
  {
    id: 5,
    title: "Macbook Landing Pages",
    description:
      "An implementation of macbook landing pages using GSAP for smooth animation",
    image: "/projects/mac-landing.PNG",
    tags: ["React", "Tailwind", "GSAP", "Three.js", "Zustand"],
    demoUrl:
      "https://macbook-landing-nextjs-q6cnfvq41-tofflys-projects.vercel.app",
    githubUrl: "https://github.com/toffly/macbook-landing-nextjs",
  },
  {
    id: 6,
    title: "Gsap Milk",
    description:
      "Clone of Milk products for educationnal purpose of learning GSAP ",
    image: "/projects/gsap-milk.PNG",
    tags: ["React", "Tailwind", "GSAP"],
    demoUrl: "https://gsap-milk.vercel.app",
    githubUrl: "https://github.com/toffly/gsap-milk",
  },
  {
    id: 7,
    title: "Mojito Gsap",
    description: "Bar website showcase menu and animation using GSAP",
    image: "/projects/gsap-mojito.PNG",
    tags: ["React", "Tailwind", "GSAP"],
    demoUrl: "https://mojito-gsap-seven.vercel.app",
    githubUrl: "https://github.com/toffly/mojito-gsap",
  },
  {
    id: 8,
    title: "YC Directory",
    description: "Nextjs tailwind and sanity showcase of blog website",
    image: "/projects/yc-directory.PNG",
    tags: ["React", "Next.js", "Tailwind", "Sanity"],
    demoUrl: "https://yc-directory-indol-nine.vercel.app",
    githubUrl: "https://github.com/toffly/YC_Directory",
  },
  {
    id: 9,
    title: "MacOS Portfolio",
    description: "Portfolio with theme of MacOS using GSAP",
    image: "/projects/gsap-mac-portfolio.PNG",
    tags: ["React", "Tailwind", "Zustand", "GSAP"],
    demoUrl: "https://mojito-gsap-sqou.vercel.app",
    githubUrl: "https://github.com/toffly/MacOs_Portfolio",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Some of the projects showcase my past learning experiences
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="relative group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="text-xl font-semibold my-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-2">
                {project.description}
              </p>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag,index) => (
                    <span key={index} className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-secondary-foreground border">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <div className="absolute bottom-2 left-2 flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground hover:text-primary transition-colors duration-300"
                    >
                      <GitBranchIcon size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="https://github.com/toffly" target="_blank" className="cosmic-button w-fit flex justify-center items-center mx-auto gap-2">
            Check my Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;

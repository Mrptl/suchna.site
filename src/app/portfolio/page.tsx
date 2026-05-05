import Link from "next/link";

const projects = [
  {
    title: "Suchna CRM",
    description: "A powerful Customer Relationship Management system designed to enhance customer interactions, track leads, and drive business growth.",
    tags: ["React", "Node.js", "PostgreSQL", "GraphQL"],
    link: "https://suchnaconsulting26-dotcom.github.io/Suchna_CRM_Advanced/",
    colSpan: "md:col-span-8",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Health Assistant (MediAi)",
    description: "An intelligent health assistant application designed to help users track health metrics and manage appointments.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://mrptl.github.io/MediAi/",
    colSpan: "md:col-span-4",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Bhagawati Timber's",
    description: "A comprehensive website showcasing timber products, services, and company information with modern design.",
    tags: ["HTML5", "CSS", "JavaScript"],
    link: "https://bhagawatitimbers.com",
    colSpan: "md:col-span-4",
    image: "https://images.unsplash.com/photo-1610555356070-d0efb6505f81?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Andani Polymers",
    description: "Professional website featuring polymer products, manufacturing capabilities, and industry expertise.",
    tags: ["HTML5", "CSS3", "JavaScript", "PHP"],
    link: "https://suchnaconsulting26-dotcom.github.io/Adani_Polymers/",
    colSpan: "md:col-span-4",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Bhagawati PaperBox",
    description: "Informational website displaying packaging solutions, product catalog, and business services.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    link: "https://suchnaconsulting26-dotcom.github.io/Bhagawati_PaperBox/",
    colSpan: "md:col-span-4",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website showcasing my skills, projects, and experience as a web developer.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://suchnaconsulting26-dotcom.github.io/Portfolio/",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Custom SaaS for analytics",
    description: "Scalable stack, role-based access, and near real-time dashboards for detailed insights.",
    tags: ["SaaS", "Analytics", "Dashboard"],
    link: "#",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Shree Bhramani Industries",
    description: "Industrial Printers Portfolio including CIJ, TIJ, Laser, and a complete range of industrial coding and printing machinery.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    link: "https://mrptl.github.io/Shree-Bhramani-Enterprise/Our_Printers.html",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "TimberFrame 3D Designer",
    description: "A professional 3D design application for architects and builders featuring real-time rendering, dimension management, and project synchronization.",
    tags: ["React", "Three.js", "Supabase"],
    link: "https://designyourownlog.vercel.app/",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Job Card System",
    description: "A comprehensive Job Card System for managing workflows and operational tasks.",
    tags: ["SaaS", "Management", "Web App"],
    link: "https://jobcardsystem-mocha.vercel.app/login",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Plumtric Solutions",
    description: "A professional business website showcasing services, solutions, and corporate identity.",
    tags: ["Web Development", "Business", "Corporate"],
    link: "https://suchnaconsulting26-dotcom.github.io/Plumtric-Solutions/#home",
    colSpan: "md:col-span-6",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Employee Management System",
    description: "A centralized platform for efficiently managing employee records, tracking attendance, and streamlining HR workflows.",
    tags: ["SaaS", "HR", "Management"],
    link: "https://ems-eight-peach.vercel.app/login",
    colSpan: "md:col-span-8",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
  },
  {
    title: "Khushi Packaging",
    description: "A digital storefront for a packaging company, highlighting product offerings and business capabilities.",
    tags: ["Web Development", "Business", "Packaging"],
    link: "https://khushi-packaging.vercel.app/",
    colSpan: "md:col-span-4",
    image: "/khushi-cover.png"
  }
];

export default function PortfolioPage() {
  return (
    <div className="pt-24 pb-20 fade-in">
    <main className="pt-24 pb-20">
{/*  Hero Section  */}
<section className="relative px-8 pt-16 pb-24 max-w-7xl mx-auto overflow-hidden">
<div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
<div className="absolute -bottom-24 -left-24 w-96 h-96 bg-tertiary/10 rounded-full blur-[100px]"></div>
<div className="relative z-10 space-y-6">
<div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
<span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase font-label">Results We've Shipped</span>
</div>
<h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight max-w-4xl">
                    Our Proof of <br/>
<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Concept.</span>
</h1>
<p className="text-on-surface-variant text-xl max-w-2xl font-body leading-relaxed">
                    A curated selection of digital monoliths engineered for performance, precision, and the evolution of industry leaders.
                </p>
</div>
</section>
{/*  Category Filters  */}
<section className="px-8 mb-16 max-w-7xl mx-auto">
<div className="flex flex-wrap gap-4 items-center">
<button className="px-6 py-2 rounded-full bg-primary text-on-primary font-bold text-sm tracking-wide transition-all">All Projects</button>
<button className="px-6 py-2 rounded-full border border-outline-variant hover:border-primary/50 text-on-surface-variant hover:text-primary font-bold text-sm tracking-wide transition-all">Web Development</button>
<button className="px-6 py-2 rounded-full border border-outline-variant hover:border-primary/50 text-on-surface-variant hover:text-primary font-bold text-sm tracking-wide transition-all">SaaS</button>
<button className="px-6 py-2 rounded-full border border-outline-variant hover:border-primary/50 text-on-surface-variant hover:text-primary font-bold text-sm tracking-wide transition-all">Healthcare</button>
</div>
</section>
{/*  Project Grid (Bento Style)  */}
<section className="px-8 max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
  {projects.map((project, i) => (
    <a 
      key={i} 
      href={project.link} 
      target={project.link !== "#" ? "_blank" : "_self"} 
      rel={project.link !== "#" ? "noopener noreferrer" : ""} 
      className={`group relative overflow-hidden rounded-xl bg-surface-container-low border border-white/5 transition-all duration-500 hover:shadow-[0_0_40px_rgba(129,236,255,0.1)] block ${project.colSpan}`}
    >
      <div className={`w-full relative ${project.colSpan.includes('8') || project.colSpan.includes('6') ? 'aspect-[16/9]' : 'aspect-square md:aspect-[4/5]'}`}>
        <img 
          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
          alt={project.title} 
          src={project.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
      </div>
      <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full bg-gradient-to-t from-background to-transparent flex flex-col justify-end">
        <h3 className={`${project.colSpan.includes('8') ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'} font-bold tracking-tight mb-2`}>
          {project.title}
        </h3>
        <p className="text-sm text-on-surface-variant mb-4 line-clamp-2 md:line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-1 text-[10px] bg-white/10 border border-white/10 rounded font-bold tracking-wider uppercase text-white/80">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  ))}
</div>
</section>
{/*  Process Snippet Section (Editorial Transition)  */}
<section className="mt-32 px-8 py-24 bg-surface-container-low/50 relative overflow-hidden">
<div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
<div className="md:w-1/2 space-y-8">
<h2 className="text-4xl font-bold tracking-tighter">Precision in Every Byte.</h2>
<div className="space-y-6">
<div className="flex gap-4">
<div className="h-10 w-10 flex-shrink-0 bg-primary/10 rounded flex items-center justify-center text-primary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>architecture</span>
</div>
<div>
<h4 className="font-bold text-lg">Structural Integrity</h4>
<p className="text-on-surface-variant text-sm mt-1">We build on resilient, scalable architectures that outlast market shifts.</p>
</div>
</div>
<div className="flex gap-4">
<div className="h-10 w-10 flex-shrink-0 bg-tertiary/10 rounded flex items-center justify-center text-tertiary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>cognition</span>
</div>
<div>
<h4 className="font-bold text-lg">AI Integration</h4>
<p className="text-on-surface-variant text-sm mt-1">Not just buzzwords. We integrate models that drive tangible ROI.</p>
</div>
</div>
</div>
</div>
<div className="md:w-1/2 relative">
<div className="glass-card border border-white/5 p-8 rounded-xl shadow-2xl">
<div className="flex items-center gap-2 mb-6">
<div className="w-3 h-3 rounded-full bg-red-500/50"></div>
<div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
<div className="w-3 h-3 rounded-full bg-green-500/50"></div>
</div>
<div className="font-mono text-sm space-y-2 text-primary/80">
<p className="text-gray-500">// Processing project metadata...</p>
<p><span className="text-tertiary">const</span> techStack = ["React", "Go", "TensorFlow"];</p>
<p><span className="text-tertiary">async function</span> optimize() {"{"}</p>
<p className="pl-4">await loadSecurityProtocol();</p>
<p className="pl-4">deployEdge(location.GLOBAL);</p>
<p>{"}"}</p>
</div>
</div>
<div className="absolute -z-10 -bottom-8 -right-8 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
</div>
</div>
</section>
</main>
    </div>
  );
}
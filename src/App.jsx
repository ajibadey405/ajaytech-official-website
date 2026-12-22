import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Cpu, HardDrive,
  Laptop, LifeBuoy, Menu, Network, Printer, ShieldCheck, Smartphone, Sparkles, X, Zap,
} from 'lucide-react';
import logoImage from '../Capture.PNG';

const whatsapp = 'https://wa.me/2348101846280';
function getCurrentYear() {
  return new Date().getFullYear();
}

const images = {
  about: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
};
const services = [
  { slug: 'web-development', title: 'Website Design & Development', short: 'Thoughtful websites that make your business easier to discover, trust and contact.', icon: Code2, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative photograph of a developer working at a computer with code on screen.', detail: 'From a clear first website to a complete online store, we build responsive digital experiences around the way your business works.', items: ['Business and corporate websites', 'E-commerce and portfolio websites', 'WordPress and Elementor', 'Website maintenance and SEO'] },
  { slug: 'computer-services', title: 'Computer Services', short: 'Practical diagnostics, repairs and upgrades to keep your devices working.', icon: Laptop, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative photograph of a desktop computer and keyboard on a workstation.', detail: 'Get help with common computer problems, setup and maintenance. We focus on identifying the issue and explaining the next steps clearly.', items: ['Computer troubleshooting and repairs', 'Hardware and software installation', 'System upgrades and maintenance'] },
  { slug: 'networking', title: 'Networking Solutions', short: 'Stable, well-configured connections for home and work environments.', icon: Network, image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative photograph of network servers and connected infrastructure.', detail: 'We help set up and troubleshoot the everyday network infrastructure that keeps people and devices connected.', items: ['LAN installation and configuration', 'Network and connectivity troubleshooting', 'Cable installation and router configuration'] },
  { slug: 'business-online-services', title: 'Business & Online Services', short: 'Friendly support for online applications and essential digital tasks.', icon: Sparkles, image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative photograph of colleagues collaborating around a laptop.', detail: 'Get guided support with digital processes and online services, with a focus on making each step straightforward.', items: ['Online registration and applications', 'Digital business support', 'General IT consultancy'] },
  { slug: 'printer-services', title: 'Printer Services', short: 'Setup, maintenance and troubleshooting for printers and supplies.', icon: Printer, image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative photograph of a desktop printer in a workspace.', detail: 'We help businesses and individuals get their printers working reliably, from initial setup to routine troubleshooting.', items: ['Printer repairs and troubleshooting', 'Cartridge refilling', 'Printer installation and configuration'] },
  { slug: 'smart-technology', title: 'Smart Technology & IoT', short: 'Useful connected-device ideas that make everyday work smarter.', icon: Cpu, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Illustrative close-up of electronic circuitry used in connected devices.', detail: 'Explore practical ways to connect devices and automate routine tasks around your home or business.', items: ['Internet of Things solutions', 'Smart device integration', 'Practical technology automation'] },
];
const navItems = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Contact', '/contact']];

function WhatsAppLink({ children = 'Chat on WhatsApp', className = 'button button-green', message, ariaLabel }) {
  const href = message ? `${whatsapp}?text=${encodeURIComponent(message)}` : whatsapp;
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel}>{children}<ArrowUpRight size={17} /></a>;
}

function WhatsAppIcon({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.9a8.1 8.1 0 1 1 15.8-3.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.1 1-.6 1.4-.5.5-1.2.7-1.9.6-1.1-.2-2.4-.8-3.7-2-1.5-1.3-2.4-2.9-2.7-4-.2-.8.1-1.4.5-1.8Z" fill="currentColor" />
  </svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner">
    <Link to="/" className="brand" aria-label="Ajaytech home" onClick={() => setOpen(false)}>
      <BrandMark />
    </Link>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
      {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
      <WhatsAppLink className="button button-dark nav-cta">Talk to us</WhatsAppLink>
    </nav>
  </div></header>;
}

function BrandMark() {
  return <span className="brand-mark"><img src={logoImage} alt="" /></span>;
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  return <article className="service-card"><div className="service-icon"><Icon size={22} strokeWidth={1.8} /></div><h3>{service.title}</h3><p>{service.short}</p><Link className="text-link" to={`/services/${service.slug}`}>Explore service <ArrowRight size={16} /></Link></article>;
}

function Home() {
  return <>
    <section className="hero"><div className="container hero-content">
      <div className="hero-copy"><span className="eyebrow eyebrow-pale"><span className="eyebrow-dot" /> Practical technology, personal service</span><h1>Technology that<br />moves you <em>forward.</em></h1><p>From professional website development to computer repairs, networking and smart technology, we help people and businesses work smarter.</p><div className="hero-actions"><Link className="button button-lime" to="/services">Explore our services <ArrowRight size={17} /></Link><WhatsAppLink className="button button-outline" message="Hello Ajaytech, I would like to discuss a project." >Contact us on WhatsApp</WhatsAppLink></div><div className="hero-note"><span className="note-line" /> “I build practical digital solutions.”</div></div>
      <div className="hero-stamp"><span>TECH THAT</span><strong>WORKS.</strong><span>BUILT AROUND YOU</span></div>
      <a className="scroll-hint" href="#intro"><ArrowDown size={16} /> Scroll to explore</a>
    </div></section>
    <section id="intro" className="intro-section section-pad"><div className="container intro-grid"><div className="intro-label"><span className="eyebrow">01 / A little about us</span><span className="intro-line" /></div><div><h2>Good technology should make life <span>easier.</span></h2><p className="intro-copy">Ajaytech Integrated System Enterprises is a technology solutions and IT support company serving people and businesses in Ibadan and beyond. We pair hands-on technical expertise with straight-talking, dependable service.</p><Link className="text-link" to="/about">Get to know Ajaytech <ArrowRight size={16} /></Link></div><div className="intro-aside"><ShieldCheck size={25} /><p>Practical help.<br />Thoughtful solutions.<br />Support you can reach.</p></div></div></section>
    <section className="services-section section-pad"><div className="container"><SectionHeading eyebrow="02 / What we do" title={<>Technology help for<br className="desktop-break" /> the things that matter.</>} copy="A reliable partner for your digital needs, from your first website to the tech you use every day." /><div className="service-grid">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div><div className="section-bottom-link"><span>Need something specific? Let’s figure it out together.</span><WhatsAppLink className="text-link" message="Hello Ajaytech, I have a question about your services.">Tell us what you need <ArrowRight size={16} /></WhatsAppLink></div></div></section>
    <section className="difference-section section-pad"><div className="container difference-grid"><div className="difference-intro"><span className="eyebrow eyebrow-pale">03 / The Ajaytech difference</span><h2>Technology is better when it <em>works for you.</em></h2><p>We keep the process human: listen first, recommend what makes sense, and stay available when you need support.</p><Link className="button button-lime" to="/about">More about us <ArrowRight size={17} /></Link></div><div className="benefit-list">{[['01', 'Practical by design', 'Useful solutions shaped around your real needs.'], ['02', 'Professional delivery', 'Careful work, clear communication and respect for your time.'], ['03', 'Straightforward value', 'Affordable options and honest guidance from the start.'], ['04', 'Support that stays', 'We are here to help beyond the initial setup.']].map(([n, title, text]) => <div className="benefit-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={19} /></div>)}</div></div></section>
    <section className="work-section section-pad"><div className="container work-grid"><div className="work-art" aria-label="Ajaytech practical digital solutions graphic"><div className="work-orbit orbit-one" /><div className="work-orbit orbit-two" /><div className="work-center"><Zap size={39} fill="currentColor" /><span>AJAYTECH</span></div><span className="work-caption">IDEAS INTO EVERYDAY IMPACT</span></div><div className="work-copy"><span className="eyebrow">04 / Work with us</span><h2>Your next idea deserves a solid start.</h2><p>Whether you need a new website, a device fixed or a technology partner you can call, let’s talk about what would work best.</p><WhatsAppLink message="Hello Ajaytech, I have a project I would like to discuss." >Start a conversation <ArrowRight size={17} /></WhatsAppLink></div></div></section>
    <Callout />
  </>;
}

function Callout() {
  return <section className="callout-section"><div className="container callout-inner"><span className="eyebrow">Have a project or a technical issue?</span><h2>Let’s build something<br /><em>that works for you.</em></h2><p>Tell us what you need. We’ll take it from there.</p><WhatsAppLink className="button button-lime" message="Hello Ajaytech, I would like to make an enquiry.">Chat with us on WhatsApp</WhatsAppLink><span className="callout-decoration">AT.</span></div></section>;
}

function PageIntro({ eyebrow, title, copy }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div></section>;
}

function About() {
  return <><PageIntro eyebrow="About Ajaytech" title={<>Technology should feel<br /><em>within reach.</em></>} copy="We make dependable digital and IT support accessible, practical and personal." /><section className="section-pad"><div className="container about-grid"><div className="about-visual"><img src={images.about} alt="Illustrative photograph of colleagues collaborating around a laptop." loading="lazy" /><span>AJAYTECH<br /><strong>BUILT FOR WHAT’S NEXT.</strong></span></div><div className="about-copy"><span className="eyebrow">Who we are</span><h2>Practical solutions.<br /><span>Real people.</span></h2><p>Ajaytech Integrated System Enterprises helps individuals and businesses make better use of technology. Our work spans website development, computer and printer services, networking, online business support and smart technology.</p><p>We believe good service begins with listening. That means understanding the problem, offering a clear next step and doing the work with care.</p><div className="about-values">{['Clear, honest communication', 'Solutions matched to your needs', 'Dependable after-service support'].map(item => <span key={item}><Check size={16} />{item}</span>)}</div><WhatsAppLink message="Hello Ajaytech, I would like to learn more about your services." /></div></div></section><Callout /></>;
}

function Services() {
  return <><PageIntro eyebrow="Our services" title={<>The right tech help,<br /><em>without the runaround.</em></>} copy="Explore our services or get in touch if you need help with something specific." /><section className="services-section section-pad"><div className="container"><div className="service-grid service-grid-page">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div></div></section><Callout /></>;
}

function ProjectCapabilities() {
  const capabilities = [
    {
      icon: Sparkles,
      number: '01',
      title: 'Landing Page Creation',
      copy: 'Focused, conversion-ready pages for campaigns, products and service launches.',
      tags: ['Responsive', 'Lead-focused', 'Fast'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85',
    },
    {
      icon: Laptop,
      number: '02',
      title: 'Website Development',
      copy: 'Professional business, portfolio and e-commerce websites built around real goals.',
      tags: ['Custom design', 'SEO-ready', 'Secure'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
    },
    {
      icon: Smartphone,
      number: '03',
      title: 'Mobile App Development',
      copy: 'Useful mobile experiences that connect customers and simplify everyday operations.',
      tags: ['Android', 'iOS-ready', 'Scalable'],
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=85',
    },
    {
      icon: Code2,
      number: '04',
      title: 'Build a custom project',
      copy: 'Have an idea that needs a tailored digital solution? Let’s shape the right project together.',
      tags: ['Tailored scope', 'Built for you', 'Let’s discuss'],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85',
    },
  ];

  return <section className="project-capabilities section-pad"><div className="container"><SectionHeading eyebrow="Digital project capabilities" title={<>Built for visibility,<br />usability and growth.</>} copy="Choose the right digital solution for your idea, audience and next stage of growth." /><div className="capability-grid">{capabilities.map(({ icon: Icon, number, title, copy, tags, image }) => <article className="capability-card" key={title}><div className="capability-image"><img src={image} alt="" loading="lazy" /><span><Icon size={20} /></span><b>{number}</b></div><div className="capability-copy"><h3>{title}</h3><p>{copy}</p><div className="capability-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div><WhatsAppLink className="capability-link" message={`Hello Ajaytech, I would like to discuss ${title}.`}>Discuss this project <ArrowUpRight size={15} /></WhatsAppLink></div></article>)}</div></div></section>;
}

function BusinessOnlineServices() {
  const groups = [
    { icon: ShieldCheck, title: 'NIN Services', items: ['NIN enrolment', 'NIN verification', 'NIN personalisation', 'IPE clearance', 'NIN modifications: name, phone number, date of birth or address', 'NIN validation', 'Self-service NIN de-linking', 'Self-service email retrieval'] },
    { icon: Network, title: 'BVN Services', items: ['BVN verification', 'BVN modifications: name, phone number, date of birth or address'] },
    { icon: HardDrive, title: 'NPC Attestation', items: ['Attestation letter', 'Birth certificate support'] },
    { icon: Sparkles, title: 'CAC Registrations', items: ['Business name registration', 'Company registration'] },
  ];

  return <section className="business-services"><div className="container"><SectionHeading eyebrow="Business & Online Services" title={<>Guided support for<br />essential applications.</>} copy="We help individuals and businesses complete digital registrations and verifications with clear guidance and careful attention." /><div className="business-service-grid">{groups.map(({ icon: Icon, title, items }) => <article className="business-service-card" key={title}><div className="business-service-heading"><span><Icon size={20} /></span><h3>{title}</h3></div><ul>{items.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul></article>)}</div></div></section>;
}

function ServiceDetail() {
  const { pathname } = useLocation();
  const slug = pathname.split('/').filter(Boolean).at(-1);
  const service = services.find(item => item.slug === slug);
  if (!service) return <NotFound />;
  return <><PageIntro eyebrow="Ajaytech services" title={<>{service.title.split(' & ').map((part, i) => <span key={part}>{i > 0 && <br />}{part}{i === 0 && service.title.includes(' & ') ? ' &' : ''}</span>)}</>} copy={service.short} /><section className="section-pad"><div className="container detail-grid"><img className="detail-photo" src={service.image} alt={service.imageAlt} loading="lazy" /><div className="detail-copy"><span className="eyebrow">A practical approach</span><h2>Let’s get your tech<br /><em>working for you.</em></h2><p>{service.detail}</p><div className="detail-list">{service.items.map(item => <span key={item}><Check size={16} />{item}</span>)}</div><WhatsAppLink message={`Hello Ajaytech, I would like to enquire about ${service.title}.`}>Enquire about this service</WhatsAppLink></div></div></section>{service.slug === 'business-online-services' && <BusinessOnlineServices />}<section className="more-services"><div className="container"><span className="eyebrow">More from Ajaytech</span><div className="more-service-links">{services.filter(item => item.slug !== service.slug).slice(0, 3).map(item => <Link key={item.slug} to={`/services/${item.slug}`}>{item.title}<ArrowUpRight size={16} /></Link>)}</div></div></section><Callout /></>; 
}

function Projects() {
  return <><PageIntro eyebrow="Projects & portfolio" title={<>Good work should<br /><em>speak for itself.</em></>} copy="We’re building a collection of our website, technical setup and digital support work." /><section className="section-pad"><div className="container projects-note"><div className="projects-icon"><HardDrive size={27} /></div><div><span className="eyebrow">Portfolio in progress</span><h2>We’re preparing our project showcase.</h2><p>We’ll share selected work here as it is ready to present. In the meantime, tell us about the project you have in mind.</p><WhatsAppLink message="Hello Ajaytech, I would like to discuss a project." >Discuss a project <ArrowRight size={16} /></WhatsAppLink></div></div></section><Callout /><ProjectCapabilities /></>;
}

function Contact() {
  return <><PageIntro eyebrow="Contact Ajaytech" title={<>Let’s make your<br /><em>next step easier.</em></>} copy="Talk to us about a project, a repair or the right technology support for you." /><section className="section-pad"><div className="container contact-grid"><div className="contact-card"><span className="eyebrow">Get in touch</span><h2>We’re just a message away.</h2><p>For the quickest response, send us a WhatsApp message. Share a little about what you need and we’ll get back to you.</p><WhatsAppLink message="Hello Ajaytech, I would like to make an enquiry." >Message us on WhatsApp <ArrowRight size={17} /></WhatsAppLink><div className="contact-detail"><span>PHONE / WHATSAPP</span><a href="tel:+2348101846280">+234 810 184 6280</a></div><div className="contact-detail"><span>BUSINESS ADDRESS</span><p>15, Iyanu Oluwa Estate, New Airport Road, Paara, Ibadan</p></div></div><div className="map-frame"><iframe title="Map showing Ajaytech in Ibadan" src="https://www.google.com/maps?q=9X69%2BXC%20Ibadan%2C%20Nigeria&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-label" href="https://www.google.com/maps/search/?api=1&query=9X69%2BXC%20Ibadan%2C%20Nigeria" target="_blank" rel="noreferrer"><span><Network size={16} /> FIND US IN IBADAN</span><ArrowUpRight size={16} /></a></div></div></section><section className="contact-reassurance"><div className="container"><LifeBuoy size={19} /><span>Not sure where to start? Just tell us what’s going on.</span><WhatsAppLink className="text-link" message="Hello Ajaytech, I need a little help figuring out the right service.">We can help <ArrowRight size={16} /></WhatsAppLink></div></section></>;
}

function NotFound() {
  return <section className="not-found"><div className="container"><span className="eyebrow">404 / Page not found</span><h1>This page took<br /><em>a wrong turn.</em></h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-green" to="/">Back to home <ArrowRight size={17} /></Link></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Link to="/" className="brand" aria-label="Ajaytech home"><BrandMark />
    </Link><p>“I build practical digital solutions.”</p></div><div className="footer-column"><span>EXPLORE</span>{navItems.map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}</div><div className="footer-column"><span>SERVICES</span>{services.slice(0, 4).map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}</div><div className="footer-column footer-contact"><span>LET’S CONNECT</span><a href="tel:+2348101846280">+234 810 184 6280</a><p>15, Iyanu Oluwa Estate,<br />New Airport Road, Paara,<br />Ibadan, Nigeria</p><WhatsAppLink className="footer-whatsapp">WhatsApp us</WhatsAppLink></div></div><div className="footer-bottom"><span>© {getCurrentYear()} Ajaytech Integrated System Enterprises.</span><span>Built around practical technology.</span></div></div></footer>;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const slug = pathname.split('/').filter(Boolean).at(-1);
    const service = services.find(item => item.slug === slug);
    const titles = {
      '/': 'Ajaytech | Practical Digital Solutions',
      '/about': 'About Ajaytech | Practical Digital Solutions',
      '/services': 'IT & Technology Services | Ajaytech',
      '/projects': 'Projects | Ajaytech Integrated System Enterprises',
      '/contact': 'Contact Ajaytech | Ibadan IT Support',
    };
    document.title = service
      ? `${service.title} | Ajaytech`
      : titles[pathname] || 'Page Not Found | Ajaytech';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = service
        ? `${service.short} Contact Ajaytech in Ibadan, Nigeria.`
        : 'Ajaytech delivers practical website development, computer repairs, networking, printer services and IT support in Ibadan, Nigeria.';
    }
  }, [pathname]);
  return <><Header /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} /><Route path="/services/:slug" element={<ServiceDetail />} /><Route path="/projects" element={<Projects />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /><WhatsAppLink className="floating-whatsapp" ariaLabel="Chat with Ajaytech on WhatsApp" message="Hello Ajaytech, I would like to make an enquiry."><WhatsAppIcon size={19} /><span>WhatsApp</span></WhatsAppLink></>;
}

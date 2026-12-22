# PROJECT: AJAYTECH INTEGRATED SYSTEM ENTERPRISES

## 

Business Address: 15, Iyanu Oluwa Estate, New Airport Road, Paara, Ibadan.

Add the location on google map in contacts page. 9X69+XC Ibadan

1. Project Overview

Design and develop a modern, professional, responsive corporate website for **Ajaytech Integrated System Enterprises**, a technology solutions and IT support company.

**Brand tagline:**  
"I build practical digital solutions."

The website should communicate professionalism, technical expertise, reliability, innovation, and customer satisfaction.

The website must be production-ready and suitable for deployment on a public hosting platform.

## 2. Technology Stack

- Frontend: React.js
- Language: JavaScript
- Styling: Tailwind CSS
- Icons: Lucide React
- Routing: React Router
- Build tool: Vite
- Animations: Framer Motion (where appropriate)
- Deployment: Vercel, Netlify, or any compatible hosting provider.

Use reusable React components and maintain a clean, scalable project structure.

## 3. Company Services

Create dedicated service sections covering:

### Website Design and Development
- Business websites
- Corporate websites

- Portfolio websites
- Website maintenance
- WordPress and Elementor development
- Responsive website development
- SEO optimization

### Computer Services
- Computer repairs
- Computer troubleshooting
- Hardware and software installation
- Computer maintenance
- System upgrades

### Networking Solutions
- LAN installation and configuration
- Network troubleshooting
- Network cable installation
- Router and network device configuration

### Business and Online Services
- Online registration
- Digital business support
- Online application assistance
- General IT consultancy

### Printer Services
- Printer repairs
- Printer troubleshooting
- Cartridge refilling
- Printer installation and configuration

### Smart Technology and IoT
- Internet of Things solutions
- Smart device integration
- Technology automation
- Practical digital solutions for businesses.

## 4. Website Pages

Develop the following pages:

1. Home
2. About Us
3. Services
4. Individual Service Details
5. Projects / Portfolio
6. Contact Us

Include a responsive navigation bar with a prominent WhatsApp contact button.

## 5. Homepage Structure

### Hero Section
Use a visually compelling hero section with a modern technology-themed background.

Main heading:

"Technology Solutions That Move Your Business Forward."

Supporting text:

"From professional website development to computer repairs, networking, and smart technology, Ajaytech delivers practical digital solutions that help individuals and businesses work smarter."

Primary CTA: Explore Our Services

Secondary CTA: Contact Us on WhatsApp

Display the tagline:

"I build practical digital solutions."

### About Section
Introduce Ajaytech as a technology solutions company committed to delivering reliable, affordable, and practical IT services.

### Services Section
Display all major services in attractive cards with:
- Relevant icons
- Service title
- Short description
- Learn More link

### Why Choose Ajaytech?
Highlight:
- Practical solutions
- Professional service delivery
- Affordable technology services
- Customer-focused support
- Technical expertise
- Reliable after-service support

### Portfolio Section
Showcase completed projects, websites, technical installations, and other relevant work.

Use sample project placeholders only where actual projects are unavailable. Do not invent real client testimonials or completed projects.

### Call-to-Action Section
Heading:

"Let's Build Something That Works for You."

Supporting text:

"Have a project, technical issue, or business idea? Let's discuss how Ajaytech can help."

Button: Chat With Us on WhatsApp.

### Footer
Include:
- Company name
- Tagline
- Quick navigation
- Services
- Contact information
- WhatsApp link
- Social media placeholders
- Copyright notice.

## 6. WhatsApp Integration

Use the following WhatsApp contact:

Phone number: 08101846280

WhatsApp URL:
https://wa.me/2348101846280

Important:
- Convert the Nigerian number into international format.
- Do not include the leading zero or spaces in the URL.
- Add a floating WhatsApp button visible across all pages.
- Add WhatsApp enquiry buttons to service cards and contact sections.
- Use a pre-filled message where appropriate.

Example:

https://wa.me/2348101846280?text=Hello%20Ajaytech%2C%20I%20would%20like%20to%20make%20an%20enquiry.

## 7. Design Direction

Create a premium technology-company aesthetic.

Design requirements:
- Clean and modern interface.
- Professional typography.
- Consistent spacing and alignment.
- Attractive service cards.
- Subtle animations.
- High-quality technology-related imagery.
- Responsive layouts.
- Clear visual hierarchy.
- Professional footer.

Avoid excessive gradients, unnecessary animations, cluttered layouts, and generic template appearances.

## 8. Responsive Requirements

The website must work perfectly on:
- Desktop computers
- Laptops
- Tablets
- Android phones
- iPhones

Implement mobile-first responsive design.

Ensure navigation, buttons, cards, images, and forms adapt appropriately to different screen sizes.

## 9. SEO Requirements

Implement:
- Unique page titles
- Meta descriptions
- Semantic HTML5
- Proper heading hierarchy
- Image alt attributes
- Open Graph metadata
- Sitemap.xml
- Robots.txt
- Search-engine-friendly URLs
- Local business structured data where appropriate

Target relevant keywords such as:
- Website developer in Nigeria
- Website design and development
- Computer repairs
- IT support services
- Networking services
- WordPress development
- Printer repairs

Do not invent a physical business address.

## 10. Security and Performance

- Use secure coding practices.
- Avoid exposing API keys or secrets.
- Validate and sanitize user inputs.
- Implement spam protection if contact forms use a backend.
- Optimize images.
- Lazy-load non-critical images.
- Minimize unnecessary dependencies.
- Ensure good Core Web Vitals.
- Use HTTPS on deployment.
- Ensure all external links are secure.

## 11. Functional Requirements

All navigation links must work.

All WhatsApp buttons must open the correct WhatsApp conversation.

Contact forms must have proper validation and a functional submission destination. Do not create a form that falsely reports successful submission without a working backend or submission integration.

Ensure the website has:
- Working navigation
- Functional mobile menu
- Working service links
- Working WhatsApp integration
- Functional contact mechanism
- Custom 404 page

## 12. Deployment and Delivery

Build a complete production-ready React application.

Requirements:
- Properly organized source files.
- Reusable components.
- Clean and maintainable code.
- No broken links.
- No console errors.
- No unfinished sections.
- No placeholder content presented as real company information.

Provide:
1. Complete source code.
2. README with installation instructions.
3. Environment configuration instructions if applicable.
4. Production build instructions.
5. Deployment instructions for Vercel or Netlify.

Run the production build and resolve all errors before declaring the project complete.

The final result should be a professional, functional corporate website that establishes Ajaytech as a credible technology solutions company.

## Branding and photography

- The site uses the navy, royal blue and sky blue palette specified in `Perfect/ajay logo.pdf`: `#010B40`, `#021E72`, `#056BF1` and `#06AFF2`.
- `Capture.PNG` is the full company logo used in the shared header and footer. `public/favicon.png` is a square crop of the emblem from that same image and appears beside the page title in the browser tab.
- Service and company photographs are served from the Unsplash image CDN. They have descriptive alternative text where informative and are lazy-loaded below the fold. The hero image is decorative and loads eagerly.
- The photographs are illustrative, not evidence of Ajaytech projects or customers. Loading them requires an internet connection and sends a request to Unsplash.

## Implementation notes

The first website implementation is now scaffolded with React, Vite, Tailwind CSS, React Router and Lucide icons.

### Run locally

- Install Node.js 18 or newer.
- Run `npm install` in this folder.
- Run `npm run dev` and open the local URL printed by Vite.
- Run `npm run build` to create the production build in `dist`.
- Run `npm run preview` to preview that build locally.

### Included routes and behavior

- Home, About, Services, individual service pages, Projects, Contact and a custom 404 page.
- WhatsApp enquiry links use the international number `+2348101846280`.
- The Contact page embeds the supplied Ibadan location code and links to Google Maps.
- Portfolio copy explicitly says the showcase is in progress; it does not invent past client work.
- Contact uses WhatsApp instead of a pretend-success form because no form backend or submission provider was specified.
- Basic SEO metadata, local-business structured data, `robots.txt` and `sitemap.xml` are included.

### Deployment

Deploy with the Vite preset on Vercel or Netlify, using `npm run build` and `dist`. Configure a rewrite of unknown routes to `/index.html` for direct visits to React Router pages. Replace the example hostname in `public/robots.txt` and `public/sitemap.xml` with the confirmed production domain before launch.
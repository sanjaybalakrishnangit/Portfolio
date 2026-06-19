import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SEO = () => {
  return (
    <Helmet>
      <title>Sanjay B | Software Developer Portfolio</title>
      <meta
        name="description"
        content="Portfolio of Sanjay B, Information Technology student, Software Developer, Full Stack Developer, and Backend Development Enthusiast based in Chennai, India."
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://sanjay-b.netlify.app/" />
      <meta property="og:title" content="Sanjay B | Software Developer Portfolio" />
      <meta property="og:description" content="Information Technology student & Software Developer building scalable web applications, secure backend systems, and full-stack solutions." />
      <meta property="og:image" content="https://sanjay-b.netlify.app/images/og_banner.png" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://sanjay-b.netlify.app/" />
      <meta property="twitter:title" content="Sanjay B | Software Developer Portfolio" />
      <meta property="twitter:description" content="Information Technology student & Software Developer building scalable web applications, secure backend systems, and full-stack solutions." />
      <meta property="twitter:image" content="https://sanjay-b.netlify.app/images/og_banner.png" />

      {/* Structured Data (JSON-LD) for Rich Snippets */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Sanjay B",
          "jobTitle": "Software Developer",
          "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "Misrimal Navajee Munoth Jain Engineering College"
          },
          "url": "https://sanjay-b.netlify.app/",
          "sameAs": [
            "https://github.com/sanjaybalakrishnangit",
            "https://linkedin.com/in/sanjay-b-285879336"
          ],
          "knowsAbout": [
            "Software Development",
            "Full Stack Web Development",
            "Backend Engineering",
            "MERN Stack",
            "REST APIs",
            "Node.js",
            "React.js",
            "MongoDB"
          ],
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "addressCountry": "India"
          }
        })}
      </script>
    </Helmet>
  );
};
export default SEO;

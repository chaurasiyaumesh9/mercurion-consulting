export const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Umesh Chaurasiya",
  url: "https://mercurionconsulting.com",
  image: "https://mercurionconsulting.com/umesh-profile.webp",
  jobTitle: "NetSuite SuiteCommerce & SuiteScript Technical Consultant",
  worksFor: {
    "@type": "Organization",
    name: "Mercurion Consulting",
  },
  sameAs: [
    "https://www.linkedin.com/in/uc1990/",
    "https://github.com/chaurasiyaumesh9",
  ],
  knowsAbout: [
    "NetSuite", "SuiteCommerce Advanced", "SuiteScript 2.x", "SuiteScript", "Celigo", "SuiteTalk", "SuiteQL", "eCommerce Integrations",
  ],
};

export const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://mercurionconsulting.com/#services",
  name: "Mercurion Consulting",
  url: "https://mercurionconsulting.com",
  logo: "https://mercurionconsulting.com/logo.webp",
  image: "https://mercurionconsulting.com/og-image.webp",
  description:
    "Mercurion Consulting provides remote NetSuite technical consulting, SuiteCommerce Advanced development, SuiteScript automation, and eCommerce integrations for growing brands.",
  telephone: "+91-840-790-7092",
  priceRange: "$$$$",

  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://mercurionconsulting.com/"
  },

  provider: {
    "@type": "Organization",
    name: "Mercurion Consulting",
    url: "https://mercurionconsulting.com"
  },

  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Germany" },
    { "@type": "Country", name: "Switzerland" }
  ],

  address: {
    "@type": "PostalAddress",
    addressCountry: "IN"
  },

  serviceType: [
    "SuiteCommerce Advanced Development", "SuiteScript Development", "NetSuite Integration Services", "NetSuite Technical Consulting"
  ],

  knowsAbout: [
    "NetSuite", "SuiteCommerce Advanced", "SuiteScript 2.x", "SuiteFlow", "SuiteBuilder", "SuiteTalk", "SuiteQL", "Celigo"
  ],

  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "11:00",
    closes: "20:00"
  }
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mercurion Consulting",
  url: "https://mercurionconsulting.com",
  logo: "https://mercurionconsulting.com/logo.webp", // Add a logo file
  description:
    "NetSuite SuiteCommerce Advanced, SuiteScript, and eCommerce integration consulting services.",
  founder: {
    "@type": "Person",
    name: "Umesh Chaurasiya",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@mercurionconsulting.com",
    contactType: "Customer Service",
    areaServed: "Worldwide",
  },
  sameAs: ["https://www.linkedin.com/in/uc1990/"],
};

export const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Mercurion Consulting",
  url: "https://mercurionconsulting.com",
  logo: "https://mercurionconsulting.com/favicon.ico",
  image: "https://mercurionconsulting.com/umesh-profile.webp",
  description:
    "NetSuite SuiteCommerce Advanced, SuiteScript, and eCommerce integration consulting services.",
  founder: {
    "@type": "Person",
    name: "Umesh Chaurasiya",
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "NetSuite Consulting Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SuiteCommerce Advanced Development",
          description:
            "Storefront customization, themes, extensions, checkout work, and SuiteCommerce version upgrades.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SuiteScript Development",
          description:
            "SuiteScript 2.x automation using Map/Reduce, Scheduled, Suitelet, User Event, Client, and Scriptable Cart scripts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "NetSuite System Integrations",
          description:
            "Celigo, ShipHawk, Mailchimp, WooCommerce, REST, and SOAP integration delivery.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "eCommerce Frontend Engineering",
          description:
            "Complementary frontend development for NetSuite-connected storefront and internal-tool teams.",
        },
      },
    ],
  },
  serviceType: [
    "NetSuite Technical Consulting", "SuiteCommerce Advanced Development", "SuiteScript Development", "NetSuite Integration Consulting",
  ],
};

export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can you be hired as a remote NetSuite consultant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. I work with global teams as a remote NetSuite SuiteCommerce and SuiteScript consultant, collaborating directly across time zones and delivery workflows.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide SuiteCommerce Advanced development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. I deliver SuiteCommerce storefront customization, checkout and cart workflows, themes, extensions, performance improvements, and version upgrades.",
      },
    },
    {
      "@type": "Question",
      name: "Do you build NetSuite integrations and automation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. I build SuiteScript automation and integrations with tools such as Celigo, ShipHawk, Mailchimp, WooCommerce, and REST/SOAP APIs.",
      },
    },
    {
      "@type": "Question",
      name: "What is your availability for consulting projects?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I am available for both short-term and long-term consulting engagements, including contract positions, project-based work, and technical advisory roles. Contact me to discuss your specific needs and timeline.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with international clients?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. I work with clients globally and have experience with remote collaboration across different time zones. I can adapt my schedule to overlap with your team's working hours.",
      },
    },
  ],
};

// Helper function to generate breadcrumb schema for service pages
export const getBreadcrumbSchema = (
  items: Array<{ name: string; url: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

// Helper function for individual service pages
export const getServicePageSchema = (
  serviceName: string,
  description: string,
  url: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: serviceName,
  description: description,
  url: url,
  provider: {
    "@type": "Person",
    name: "Umesh Chaurasiya",
    jobTitle: "NetSuite SuiteCommerce & SuiteScript Consultant",
  },
  areaServed: "Worldwide",
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://mercurionconsulting.com",
  },
});

// Helper function for HowTo schema on implementation pages
export const getHowToSchema = (
  name: string,
  description: string,
  url: string,
  steps: Array<{ name: string; text: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name,
  description,
  url,
  step: steps.map((step) => ({
    "@type": "HowToStep",
    name: step.name,
    text: step.text,
  })),
});

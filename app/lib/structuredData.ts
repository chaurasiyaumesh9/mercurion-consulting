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

export const professionalServiceStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://mercurionconsulting.com/#services",
  name: "Mercurion Consulting",
  url: "https://mercurionconsulting.com",
  logo: "https://mercurionconsulting.com/mercurion-logo.png",
  image: "https://mercurionconsulting.com/og-image.webp",
  description:
    "Mercurion Consulting provides remote NetSuite technical consulting, SuiteCommerce Advanced development, SuiteScript automation, and eCommerce integrations for growing brands.",
  telephone: "+91-8407907092",
  email: "contact@mercurionconsulting.com",
  founder: {
    "@type": "Person",
    name: "Umesh Chaurasiya",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://mercurionconsulting.com/",
  },
  provider: {
    "@type": "Organization",
    name: "Mercurion Consulting",
    url: "https://mercurionconsulting.com",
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
            "Storefront customization across checkout, cart, PLP, and PDP; SCA theme and extension development; and controlled version upgrades for production eCommerce sites.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SuiteScript Development",
          description:
            "SuiteScript 2.x development including Map/Reduce, Scheduled, Suitelet, User Event, Client Scripts, and Scriptable Cart automation.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "NetSuite System Integrations",
          description:
            "Celigo iPaaS, ShipHawk, Mailchimp, WooCommerce–NetSuite sync, and REST/SOAP API integrations designed around reliable business workflows.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Angular Frontend Engineering",
          description:
            "A complementary capability for teams modernizing storefront or internal-tool frontends alongside NetSuite, backed by enterprise tax-compliance application delivery using ngRx, RxJS, and ag-grid.",
        },
      },
    ],
  },
  serviceType: [
    "SuiteCommerce Advanced Development",
    "SuiteScript Development",
    "NetSuite System Integrations",
    "Angular Frontend Engineering",
  ],
  knowsAbout: [
    "NetSuite",
    "SuiteCommerce Advanced",
    "SuiteScript 2.x",
    "SuiteFlow",
    "SuiteBuilder",
    "SuiteTalk",
    "SuiteQL",
    "Celigo",
  ],
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mercurion Consulting",
  legalName: "Mercurion Consulting Private Limited",
  alternateName: "Mercurion",
  url: "https://mercurionconsulting.com",
  logo: "https://mercurionconsulting.com/mercurion-logo.png",
  description:
    "NetSuite SuiteCommerce Advanced, SuiteScript, and eCommerce integration consulting services.",
  founder: {
    "@type": "Person",
    name: "Umesh Chaurasiya",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@mercurionconsulting.com",
    telephone: "+91-8407907092",
    contactType: "Customer Service",
    areaServed: "Worldwide",
  },
  sameAs: [
    "https://www.linkedin.com/in/uc1990/",
    "https://github.com/chaurasiyaumesh9",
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

// Helper function for individual service pages with Organization provider
export const getOrganizationServiceSchema = (
  serviceName: string,
  description: string,
  url: string,
  serviceType: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: serviceName,
  serviceType,
  description,
  url,
  provider: {
    "@type": "Organization",
    name: organizationStructuredData.name,
    url: organizationStructuredData.url,
  },
  areaServed: "Worldwide",
});

// Helper function for blog posts
export const getBlogPostingSchema = (post: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt?: string;
  image: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  url: post.url,
  mainEntityOfPage: post.url,
  image: post.image,
  datePublished: post.publishedAt,
  dateModified: post.updatedAt ?? post.publishedAt,
  author: {
    "@type": "Person",
    name: personStructuredData.name,
    url: personStructuredData.url,
    sameAs: personStructuredData.sameAs,
  },
  publisher: {
    "@type": "Organization",
    name: organizationStructuredData.name,
    url: organizationStructuredData.url,
  },
});

// Helper function for FAQPage schema on pages with visible FAQs
export const getFaqPageSchema = (
  faqs: Array<{ question: string; answer: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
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

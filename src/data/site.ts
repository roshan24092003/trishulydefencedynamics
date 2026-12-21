/** All company information lives here. Edit this file to update the website. */
export const company = {
  name: 'Trishulya Defence Dynamics',
  legalName: 'Trishulya Defence Dynamics Private Limited',
  tagline: 'Three prongs. One purpose.',
  country: 'India',
  state: 'Uttarakhand',
  email: 'trishulyadefencedynamics@gmail.com',
  // Company-domain mailboxes shown on the Contact, Home and About pages.
  emails: [
    { label: 'General enquiries', address: 'info@trishulyadefencedynamics.com' },
    { label: 'HR and careers', address: 'hr@trishulyadefencedynamics.com' },
  ],
  // Leave empty until verified. Empty fields are hidden on the site.
  address: '',
  cin: 'U72100UT2026PTC022507',
  gstin: '05AANCT7210P1ZV',
  founded: '2026',
  // Paste a Google Maps "embed" URL only for a verified address.
  mapEmbedUrl: '',
  // Form service URL (e.g. Formspree). Empty = the form only drafts an email.
  formEndpoint: '',
};

export const phones = [

  { name: 'HR', role: 'Careers', display: '+91 7001411580', tel: '+917001411580' },
];

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About Us' },
  { href: '/capabilities/', label: 'Capabilities' },
  { href: '/technology/', label: 'Technology' },
  { href: '/contact/', label: 'Contact' },
];
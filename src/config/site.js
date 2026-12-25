// Central site configuration for MetaFlow Technologies
// Update these URLs/values when your Google Form, contact endpoint, and socials are finalized.
export const SITE_CONFIG = {
  brandName: 'MetaFlow Technologies',
  shortName: 'METAFLOW',
  subName: 'TECHNOLOGIES',
  tagline: 'Build Beyond Imagination.',
  domain: 'metaflowtechnologies.in',
  documentationFee: '₹99',

  // Single common Google Form URL used by ALL 9 internship cards and Apply Now buttons
  googleFormUrl: 'https://forms.gle/hdtTxsYzkyu48TrE7',

  // FormSubmit AJAX endpoint delivers enquiries straight to info@metaflowtechnologies.in (no API key exposed)
  // First submission triggers a one-time activation email to info@metaflowtechnologies.in.
  contactFormEndpoint: 'https://formsubmit.co/ajax/info@metaflowtechnologies.in',

  contact: {
    email: 'info@metaflowtechnologies.in',
    location: 'Ridge Towers, Surya Nagar, Quthbullapur, Hyderabad-500037',
    hours: 'Mon – Sat · 10:00 AM – 6:00 PM IST',
  },

  socials: {
    linkedin: 'https://www.linkedin.com/company/metaflow-technologies/',
    instagram: 'https://www.instagram.com/metaflow_tech/',
  },
}

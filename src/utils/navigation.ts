// An array of links for navigation bar
const navBarLinks = [
  { name: "Home", url: "/" },
  { name: "Products", url: "/products" },
  { name: "Solutions", url: "/solutions" },
  { name: "Pricing", url: "/pricing" },
  { name: "Wiki", url: "https://airdb.wiki" },
  { name: "Blog", url: "/blog" },
  { name: "Contact", url: "/contact" },
];
// An array of links for footer
const footerLinks = [
  {
    section: "Ecosystem",
    links: [
      { name: "Pricing", url: "/pricing" },
      { name: "Airdb Space", url: "https://airdb.space/en/" },
      { name: "Wiki", url: "https://airdb.wiki" },
      { name: "Products & Tools", url: "/products" },
      { name: "Enterprise Solutions", url: "/solutions" },
    ],
  },
  {
    section: "Company",
    links: [
      { name: "About", url: "/about" },
      { name: "How We Work", url: "/how-we-work" },
      { name: "Terms of Service", url: "/about/terms-of-service" },
      { name: "Privacy Policy", url: "/about/privacy-policy" },
      { name: "Blog", url: "/blog" },
    ],
  },
];
// An object of links for social icons
const socialLinks = {
  github: "https://github.com/airdb",
  wiki: "https://airdb.wiki",
  facebook: "https://www.facebook.com/xairdb/",
  discord: "https://discord.com/invite/Mp4xttEqnF",
  linkedin: "https://www.linkedin.com/company/xairdb",
  x: "https://x.com/xairdb",
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};

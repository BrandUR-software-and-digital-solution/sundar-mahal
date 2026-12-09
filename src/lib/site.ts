export const siteBasePath = "/sundar-mahal";

export function publicAssetPath(path: string) {
  if (!path.startsWith("/") || path.startsWith(`${siteBasePath}/`)) {
    return path;
  }
  return `${siteBasePath}${path}`;
}

export const site = {
  name: "Sri Sundar Mahal",
  legalName: "Sri Sundar Mahal",
  tagline: "Wedding halls & celebration spaces in Sathyamangalam",
  url: "https://www.srisundarmahal.com",
  established: null,
  phones: [
    { label: "Bookings", number: "+91 99941 77999", tel: "+919994177999" },
    { label: "Front office", number: "+91 72005 70007", tel: "+917200570007" },
    { label: "Office", number: "+91 75500 41041", tel: "+917550041041" },
  ],
  whatsapp: "919994177999",
  email: null,
  address: {
    line1: "99, Thippusultan Road",
    line2: "Sathy–Athani–Bannari Main Road, Bakyalakshmi Nagar",
    line3: "Vandipalayam, Sathyamangalam",
    city: "Sathyamangalam",
    district: "Erode",
    state: "Tamil Nadu",
    pin: "638401",
    country: "IN",
  },
  hours: "Monday – Sunday, 8:00 am – 10:00 pm",
  geo: { lat: 11.5058, lng: 77.2389 },
  mapQuery: "Sri+Sundar+Mahal,+Thippusultan+Road,+Sathyamangalam,+Tamil+Nadu+638401",
  social: {
    instagram: "https://www.instagram.com/srisundarmahal/",
    facebook:
      "https://www.facebook.com/p/Sri-Sundar-Mahal-Sathyamangalam-100070812906785/",
    youtube: "https://www.youtube.com/@srisundarmahal5551",
  },
  googlePlaceId: "ChIJPWVdqwAhqTsR6d2Wl44ZdHA",
  googleReviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJPWVdqwAhqTsR6d2Wl44ZdHA",
  writeReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJPWVdqwAhqTsR6d2Wl44ZdHA",
} as const;

export const addressLines = [
  site.address.line1,
  site.address.line2,
  `${site.address.line3} ${site.address.pin}`,
];

export const mapEmbedSrc = `https://www.google.com/maps?q=${site.mapQuery}&output=embed`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${site.mapQuery}`;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

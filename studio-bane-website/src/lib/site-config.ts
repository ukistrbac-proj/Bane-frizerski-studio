// Centralni konfiguracioni fajl — zameni vrednosti pravim podacima studija.
export const site = {
  name: "Studio Lepote Moda Bane",
  fullName: "MUŠKO–ŽENSKI FRIZERSKI STUDIO LEPOTE MODA BANE",
  tagline: "Beogradski studio za muški i ženski stil",
  city: "Beograd",
  // TODO: zameni stvarnim brojem telefona iz Google profila
  phone: "",
  phoneDisplay: "Pozovi studio",
  // TODO: zameni tačnom adresom (Google Maps koordinate ispod)
  address: "Beograd, Srbija",
  mapsUrl:
    "https://www.google.com/maps/place/MUSKO+-+ZENSKI+FRIZERSKI+STUDIO+LEPOTE+MODA+BANE/@44.777799,20.480243,17z",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=44.777799,20.480243",
  coords: { lat: 44.777799, lng: 20.480243 },
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  // Radno vreme — placeholder. Zameni stvarnim vremenom.
  hours: [
    { key: "mon", label: "Ponedeljak", open: "09:00", close: "20:00" },
    { key: "tue", label: "Utorak", open: "09:00", close: "20:00" },
    { key: "wed", label: "Sreda", open: "09:00", close: "20:00" },
    { key: "thu", label: "Četvrtak", open: "09:00", close: "20:00" },
    { key: "fri", label: "Petak", open: "09:00", close: "20:00" },
    { key: "sat", label: "Subota", open: "09:00", close: "16:00" },
    { key: "sun", label: "Nedelja", open: null, close: null },
  ] as const,
};

export type Hours = (typeof site.hours)[number];

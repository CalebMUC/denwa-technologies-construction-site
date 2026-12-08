export const site = {
  name: "Denwa Innovations",
  url: "https://www.denwainnovations.co.ke",
  phone: "+254717671843",
  phoneDisplay: "+254 717 671 843",
  email: "info@denwainnovations.co.ke",
  hours: [
    { days: "Monday-Friday", open: "07:00", close: "18:00" },
    { days: "Saturday", open: "08:00", close: "16:00" },
  ],
  foundedYear: 2020,
  // TODO(client): Confirm the completed-project count; currently set to 10.
  projectsCompleted: 10,
  // TODO(client): Confirm the company street address and locality.
  address: undefined as string | undefined,
  // TODO(client): Provide the NCA registration number if applicable.
  ncaRegistrationNumber: undefined as string | undefined,
  // TODO(client): Provide verified map coordinates if available.
  geo: undefined as { latitude: number; longitude: number } | undefined,
  socials: {
    // TODO(client): Provide official profile URLs before displaying these links.
    facebook: undefined as string | undefined,
    instagram: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    twitter: undefined as string | undefined,
  },
}

export const yearsInBusiness = new Date().getFullYear() - site.foundedYear

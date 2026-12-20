/**
 * The event pinned on the home page (hero pill + "Upcoming" section).
 * Set UPCOMING_EVENT to null to unpin it once the event is over.
 * Details from https://gdg.nith.ac.in/peakhacks2027
 */
export type UpcomingEvent = {
  name: string;
  kind: string;
  url: string;
  host: string;
  tagline: string;
  startsAt: string; // ISO with offset
  endsAt: string;
  dateLabel: string;
  venue: string;
  image: string;
  stats: { value: string; label: string }[];
};

export const UPCOMING_EVENT: UpcomingEvent | null = {
  name: "PeakHacks",
  kind: "GDG Hackathon",
  url: "https://gdg.nith.ac.in/peakhacks2027",
  host: "peakhacks",
  tagline: "A 24 hour overnight hackathon. Find your way to the peak, build something real.",
  startsAt: "2027-01-16T09:00:00+05:30",
  endsAt: "2027-01-17T09:00:00+05:30",
  dateLabel: "Jan 16–17, 2027",
  venue: "New Lecture Hall, NIT Hamirpur",
  image: "/assets/peakhacks.jpg",
  stats: [
    { value: "Jan 16-17", label: "2027" },
    { value: "NIT Hamirpur", label: "New Lecture Hall" },
    { value: "24 hours", label: "Of building" },
    { value: "₹1,50,000", label: "Prize pool" },
  ],
};

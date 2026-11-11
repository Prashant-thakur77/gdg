/**
 * The event pinned on the home page (hero pill + "Upcoming" section).
 * Set UPCOMING_EVENT to null to unpin it once the event is over.
 * Details from https://gdg.nith.ac.in/labyrinth/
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
  name: "Labyrinth",
  kind: "GDG Hackathon",
  url: "https://gdg.nith.ac.in/labyrinth/",
  host: "labyrinth",
  tagline: "A 36-hour hackathon. Find your way through the maze, build something real.",
  startsAt: "2027-01-16T09:00:00+05:30",
  endsAt: "2027-01-17T18:00:00+05:30",
  dateLabel: "Jan 16–17, 2027",
  venue: "New Lecture Hall, NIT Hamirpur",
  image: "/assets/labyrinth.jpg",
  stats: [
    { value: "₹1,50,000", label: "Prize pool" },
    { value: "36h", label: "Of building" },
    { value: "300+", label: "Hackers" },
    { value: "4", label: "Tracks" },
  ],
};

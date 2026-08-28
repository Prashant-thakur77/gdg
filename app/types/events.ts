export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  details: string;
  duration: {
    start: string;
    end: string;
  };
  mode: "online" | "offline" | "mixed";
  onlineLink?: string;
}

export interface EventData {
  id?: string;
  year: string;
  title: string;
  description: string;
  date: string;
  image: string;
  details: string;
  category?: string;
  status?: "upcoming" | "happening" | "past";
  registerUrl?: string;
}


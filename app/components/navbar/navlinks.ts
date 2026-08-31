interface INavLinks {
  text: string;
  to: string;
  anchorId?: string;
}

const navlinks: INavLinks[] = [
  { text: "Home", to: "/", anchorId: "home" },
  { text: "Events", to: "/events" },
  { text: "Team", to: "/team" },
  { text: "Projects", to: "/projects" },
  { text: "Contact Us", to: "/contact", anchorId: "contact" },
];

export const LINKS_GROUP_ONE_COUNT = 4;

export default navlinks;

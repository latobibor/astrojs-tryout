export type MenuLink = { type: 'link'; label: string; href: string };

export type MenuGroup = {
  type: 'group';
  label: string;
  href: string;
  /** Text of the submenu's first link, which goes to the group's own page, e.g. "All services". */
  overviewLabel: string;
  children: MenuLink[];
};

export type MenuItem = MenuLink | MenuGroup;

export type MenuLabels = {
  /** Accessible name of the top bar. */
  navigation: string;
  more: string;
  menu: string;
};

export type DockLabels = {
  /** Accessible name of the bottom bar. Must differ from the top bar's. */
  navigation: string;
  menu: string;
  close: string;
};

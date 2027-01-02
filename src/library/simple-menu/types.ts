export type MenuLink = { label: string; href: string };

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

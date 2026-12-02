// 24×24 선 아이콘의 path. 색은 글자색(currentColor)을 따라간다. AdminIcon으로 그린다.
export const ICON_PATHS = {
  gauge: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 14l3.5-4M7 14a5 5 0 0 1 5-6",
  guide: "M18 11V4H5v16h7M8 8h7M8 12h4M15 18l2 2 4-4",
  sparkles: "M10 5l1.6 4.4L16 11l-4.4 1.6L10 17l-1.6-4.4L4 11l4.4-1.6ZM18 3v4M16 5h4M18 16v4M16 18h4",
  feedback: "M4 4h16v13H9l-5 4ZM9 10.5l2.2 2.2L15 9",
  users: "M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a4 4 0 0 1 0 7.4M18 14.5a6.5 6.5 0 0 1 3.5 5.5",
  bug: "M8 9a4 4 0 0 1 8 0M7 9h10v6a5 5 0 0 1-10 0ZM12 13v7M7 12H3M21 12h-4M7 16l-3 2M17 16l3 2M7 9 4.5 7M17 9l2.5-2M9 4l1.2 1.5M15 4l-1.2 1.5",
  sync: "M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5l2-2.5M20 20v-5h-5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l4.5 4.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  checkCircle: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12l3 3 5-5.5",
  pin: "M12 21c4.5-4 7-7.3 7-10.5a7 7 0 1 0-14 0C5 13.7 7.5 17 12 21ZM12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  chevronRight: "M10 7l5 5-5 5",
  alarm: "M4 20h16M6 20v-7a6 6 0 0 1 12 0v7M12 11l-1.5 4h3L12 18M12 2v2M4 5l1.5 1.5M20 5l-1.5 1.5",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8v.1",
  book: "M12 6H4v13h8ZM12 6h8v13h-8Z",
  robot: "M5 9h14v10H5ZM12 9V5M9 13.5v1M15 13.5v1M5 13H2.5M19 13h2.5M11 4h2",
  document: "M6 3h8l4 4v14H6ZM9 11h6M9 15h6",
  shield: "M12 3l8 2v7c0 4-3 7-8 9-5-2-8-5-8-9V5ZM12 11a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM9 15.5a3 3 0 0 1 6 0",
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5Z",
  more: "M12 5.5v.1M12 12v.1M12 18.5v.1",
  arrowLeft: "M20 12H5M11 6l-6 6 6 6",
  menu: "M4 6h16M8 12h12M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  logout: "M14 4H5v16h9M10 12h11M17 8l4 4-4 4",
} as const;

export type IconName = keyof typeof ICON_PATHS;

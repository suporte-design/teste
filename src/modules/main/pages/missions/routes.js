/**
 * Missions routes
 */
export default [
  {
    path: "missions",
    name: "missions",
    component: () => import("./index"),
    meta: {
      sort: 6,
      visible: true,
      label: "menu.missions",
      icon: "menu_book",
    },
  },
  {
    path: "missions/:slug",
    name: "view-mission",
    component: () => import("./ShowMissionPage"),
    meta: {
      visible: false,
    },
  },
  {
    path: "missions/finished/:slug",
    name: "view-finished",
    component: () => import("./ShowMissionPage"),
    meta: {
      visible: false,
    },
  },
];

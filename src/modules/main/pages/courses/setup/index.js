import i18n from "@/i18n/wrappers/i18n";

const t = i18n.global.t;

export const coursesTabs = () => [
  {
    name: "notEnrolled",
    label: t("course.tabs.notEnrolled"),
    component: "CoursesNotEnrolled",
  },
  {
    name: "inProgress",
    label: t("course.tabs.inProgress"),
    component: "CoursesInProgress",
  },
  {
    name: "finished",
    label: t("course.tabs.finished"),
    component: "CoursesFinished",
  },
];

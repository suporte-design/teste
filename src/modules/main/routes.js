export default [
  {
    path: "/lp/:slug/:user_slug/:user_id/products",
    name: "lp.products",
    component: () => import("./pages/landing-pages/lpProducts"),
    meta: {
      noAuth: true,
    },
  },
  {
    path: "/certificate/course/:slug",
    name: "public.course.certificate",
    component: () => import("./pages/course/public.certificate"),
    meta: {
      noAuth: true,
    },
  },
  {
    path: "/public/missions/:slugCompany",
    name: "public.missions",
    component: () => import("./pages/missions/PublicMissionPage"),
    meta: {
      noAuth: true,
    },
  },
  {
    path: "/public/mission/:slug",
    name: "public.missions-show",
    component: () => import("./pages/missions/PublicShowMissionPage"),
    meta: {
      noAuth: true,
    },
  },
  {
    path: "/",
    redirect: { name: "dashboard" },
    component: () => import("./views/main"),
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: () => import("./pages/home/Home"),
        meta: {
          sort: -2,
          visible: true,
          label: "menu.home",
          icon: "home",
        },
      },
      {
        path: "me/store",
        name: "me.store",
        component: () => import("./pages/me-store"),
        meta: {
          sort: -1,
          visible: true,
          label: "menu.me_store",
          icon: "store",
        },
      },
      {
        path: "landing-page",
        name: "store",
        component: () => import("./pages/products/index"),
        meta: {
          sort: -1,
          visible: true,
          label: "menu.lading_page",
          icon: "thumb_up",
        },
      },
      {
        path: "account/edit",
        name: "account.edit",
        redirect: { name: "account.personal-info" },
        component: () => import("./pages/account/edit"),
        meta: {
          sort: 0,
          visible: true,
          label: "menu.account.index",
          icon: "person",
        },
        children: [
          {
            path: "change-password",
            name: "account.change-password",
            component: () => import("./pages/account/children/change-password"),
            meta: {
              visible: false,
              label: "menu.account.children.change-password",
              icon: "home",
            },
          },
          {
            path: "change-email",
            name: "account.change-email",
            component: () => import("./pages/account/children/change-email"),
            meta: {
              visible: false,
              label: "menu.account.children.change-email",
              icon: "email",
            },
          },
          {
            path: "personal-info",
            name: "account.personal-info",
            component: () => import("./pages/account/children/personal-info"),
            meta: {
              visible: false,
              label: "menu.account.children.personal-info",
              icon: "email",
            },
          },
          {
            path: "disable-account",
            name: "account.disable-account",
            component: () => import("./pages/account/children/disable-account"),
            meta: {
              visible: false,
              label: "menu.account.children.disable-account",
              icon: "email",
            },
          },
          {
            path: "address",
            name: "account.address",
            component: () => import("./pages/account/children/address"),
            meta: {
              visible: false,
              label: "menu.account.children.address",
              icon: "streetview",
            },
          },
          {
            path: "bank-account",
            name: "account.bank-account",
            component: () => import("./pages/account/children/bank-account"),
            meta: {
              visible: false,
              label: "menu.account.children.bank-account",
              icon: "account_balance",
            },
          },
          {
            path: "social-account",
            name: "account.social-account",
            component: () => import("./pages/account/children/social-account"),
            meta: {
              visible: false,
              label: "menu.account.children.social-account",
              icon: "shared",
            },
          },
          {
            path: "my-documents",
            name: "account.my-documents",
            component: () => import("./pages/account/children/my-documents"),
            meta: {
              visible: false,
              label: "menu.account.children.my-documents",
              icon: "store",
            },
          },
          {
            path: "change-space",
            name: "account.change-space",
            component: () => import("./pages/account/children/change-space"),
            meta: {
              visible: false,
              label: "menu.account.children.change-space",
              icon: "store",
            },
          },
        ],
      },
      {
        path: "hierarchy",
        name: "hierarchy",
        component: () => import("./pages/hierarchy"),
        meta: {
          visible: false,
        },
      },
      {
        path: "notifications",
        name: "notifications",
        component: () => import("./pages/notifications"),
        meta: {
          label: "menu.notifications",
          icon: "notifications",
        },
      },
      {
        path: "my-points/how-get",
        name: "my-points.how-get",
        component: () => import("./pages/my-points/faq"),
        meta: {
          sort: 1,
          label: "menu.how_get",
          icon: "timeline",
          visible: true,
          //isNew: true,
        },
      },
      {
        path: "my-points/extracts",
        name: "my-points",
        component: () => import("./pages/my-points"),
        meta: {
          sort: 2,
          visible: true,
          label: "menu.extracts",
          icon: "receipt_long",
          //isNew: true,
        },
      },
      {
        path: "my-points/awards/all",
        name: "my-recued-points",
        component: () => import("./pages/rescue-award/closed"),
        meta: {
          sort: 3,
          visible: true,
          label: "menu.my_points_recueds",
          icon: "military_tech",
          // isNew: true,
        },
      },
      {
        path: "my-points/award",
        name: "my-points.award",
        component: () => import("./pages/rescue-award"),
        meta: {
          sort: 4,
          visible: true,
          label: "menu.my_points",
          icon: "payments",
          // isNew: true,
        },
      },
      {
        path: "sales",
        name: "sales",
        component: () => import("./pages/sales/index"),
        meta: {
          sort: 5,
          visible: true,
          label: "menu.sales",
          icon: "shopping_cart",
        },
      },
      {
        path: "commission",
        name: "commission",
        component: () => import("./pages/commission/index"),
        meta: {
          sort: 6,
          visible: true,
          label: "menu.commission",
          icon: "paid",
        },
      },
      {
        path: "missions",
        name: "missions",
        component: () => import("./pages/missions/index"),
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
        component: () => import("./pages/missions/ShowMissionPage"),
        meta: {
          visible: false,
        },
      },
      {
        path: "missions/finished/:slug",
        name: "view-finished",
        component: () => import("./pages/missions/ShowMissionPage"),
        meta: {
          visible: false,
        },
      },
      {
        path: "course/:id",
        name: "course",
        component: () => import("./pages/course/index"),
        meta: {
          visible: false,
        },
      },
      {
        path: "course/:slug/certificate",
        name: "course.certificate",
        component: () => import("./pages/course/certificate"),
        meta: {
          visible: false,
        },
      },
      {
        path: "courses/desc/:slug",
        name: "courses.desc",
        component: () => import("./pages/courses/show"),
        meta: {
          visible: false,
        },
      },

      {
        path: "my-points/awards/all",
        name: "my-points.awards.closed",
        component: () => import("./pages/rescue-award/closed"),
        meta: {
          visible: false,
        },
      },
      {
        path: "courses",
        name: "courses",
        component: () => import("./pages/courses/index"),
        meta: {
          sort: 7,
          visible: true,
          isCourseRoute: true,
          label: "menu.courses",
          icon: "collections_bookmark",
        },
      },
      {
        path: "/mag",
        name: "mag",
        beforeEnter() {
          window.open("https://mag.flip.net.br/", "_blank");
        },
        meta: {
          sort: 8,
          visible: true,
          label: "menu.mag",
          icon: "import_contacts",
        },
      },
      {
        path: "faq",
        name: "faq",
        component: () => import("./pages/faq/index"),
        meta: {
          sort: 9,
          visible: true,
          label: "menu.faq",
          icon: "help",
        },
      },
      {
        path: "",
        name: "forum",
        component: () => import("./pages/home/Home"),
        meta: {
          sort: 10,
          visible: true,
          label: "menu.forum",
          icon: "forum",
        },
      },
      {
        path: "",
        name: "exit",
        component: () => import("./pages/home/Home"),
        meta: {
          sort: 11,
          isRouteExit: true,
          visible: true,
          label: "dashboard.card_user.exit",
          icon: "logout",
        },
      },
    ],
  },
  {
    meta: {
      noAuth: true,
    },
    path: "/404",
    component: () => import("./views/404"),
    name: "404",
  },
  {
    meta: {
      noAuth: true,
    },
    path: "/:catchAll(.*)*",
    component: () => import("./views/404"),
  },
];

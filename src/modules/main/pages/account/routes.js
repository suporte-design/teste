/**
 * Account routes
 */
export default [
  {
    path: "account/edit",
    name: "account.edit",
    redirect: { name: "account.personal-info" },
    component: () => import("./edit"),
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
        component: () => import("./children/change-password"),
        meta: {
          visible: false,
          label: "menu.account.children.change-password",
          icon: "home",
        },
      },
      {
        path: "change-email",
        name: "account.change-email",
        component: () => import("./children/change-email"),
        meta: {
          visible: false,
          label: "menu.account.children.change-email",
          icon: "email",
        },
      },
      {
        path: "personal-info",
        name: "account.personal-info",
        component: () => import("./children/personal-info"),
        meta: {
          visible: false,
          label: "menu.account.children.personal-info",
          icon: "email",
        },
      },
      {
        path: "disable-account",
        name: "account.disable-account",
        component: () => import("./children/disable-account"),
        meta: {
          visible: false,
          label: "menu.account.children.disable-account",
          icon: "email",
        },
      },
      {
        path: "address",
        name: "account.address",
        component: () => import("./children/address"),
        meta: {
          visible: false,
          label: "menu.account.children.address",
          icon: "streetview",
        },
      },
      {
        path: "bank-account",
        name: "account.bank-account",
        component: () => import("./children/bank-account"),
        meta: {
          visible: false,
          label: "menu.account.children.bank-account",
          icon: "account_balance",
        },
      },
      {
        path: "social-account",
        name: "account.social-account",
        component: () => import("./children/social-account"),
        meta: {
          visible: false,
          label: "menu.account.children.social-account",
          icon: "shared",
        },
      },
      {
        path: "my-documents",
        name: "account.my-documents",
        component: () => import("./children/my-documents"),
        meta: {
          visible: false,
          label: "menu.account.children.my-documents",
          icon: "store",
        },
      },
      {
        path: "change-space",
        name: "account.change-space",
        component: () => import("./children/change-space"),
        meta: {
          visible: false,
          label: "menu.account.children.change-space",
          icon: "store",
        },
      },
    ],
  },
];

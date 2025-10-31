const Layout = () => import("@/layout/index.vue");

// 如果不需要权限校验的页面，必须在config/website.ts中whiteList配置
export default [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/layout/login/index.vue"),
    meta: {
      title: "登录",
      showLink: false,
      rank: 101
    }
  },
  // 纯详情页（不依赖 Layout），用于在 iframe 中直接展示 CRM 商机详情内容
  {
    path: "/crm/opportunmanager/opportunityinfo/detail",
    name: "OpportunityInfoDetailPure",
    component: () => import("@/views/crm/opportunityinfo/detail-pure.vue"),
    meta: {
      title: "商机详情",
      showLink: false,
      rank: 0
    }
  },
  {
    path: "/redirect",
    component: Layout,
    meta: {
      icon: "homeFilled",
      title: "首页",
      showLink: false,
      rank: 102
    },
    children: [
      {
        path: "/redirect/:path(.*)",
        name: "Redirect",
        component: () => import("@/layout/redirect.vue")
      }
    ]
  },
  {
    path: "/authredirect",
    name: "authRedirect",
    component: () => import("@/layout/login/components/authredirect.vue"),
    meta: {
      title: "授权页",
      showLink: false,
      rank: 103
    }
  },
  {
    path: "/workflow",
    component: Layout,
    redirect: "/workflow/review",
    meta: {
      title: "流程",
      showLink: false,
      rank: 2000
    },
    children: [
      {
        path: "/workflow/review",
        name: "WorkflowReviewEntry",
        meta: {
          title: "流程审批",
          hiddenTag: true,
          showLink: false
        },
        component: () => import("@/views/upms/workflow/review-entry.vue")
      }
    ]
  },
  {
    path: "/info",
    component: Layout,
    redirect: "/info/index",
    meta: {
      title: "个人信息",
      showLink: false,
      rank: 1100
    },
    children: [
      {
        path: "/info/index",
        name: "UserInfo",
        meta: {
          title: "个人信息",
          hiddenTag: false,
          showLink: true
        },
        component: () => import("@/views/upms/user/info.vue")
      }
    ]
  },
  {
    path: "/iframe",
    redirect: "/myiframe",
    component: Layout,
    meta: {
      title: "外链",
      showLink: false
    },
    children: [
      {
        path: ":routerPath",
        name: "iframe",
        meta: {
          title: "外链",
          frameSrc: ""
        },
        component: () => import("@/components/iframe/index.vue")
      }
    ]
  }
] satisfies Array<RouteConfigsTable>;

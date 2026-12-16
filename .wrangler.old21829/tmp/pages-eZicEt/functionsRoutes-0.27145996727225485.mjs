import { onRequestGet as __api_admin_overview_js_onRequestGet } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\admin\\overview.js"
import { onRequestPost as __api_admin_status_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\admin\\status.js"
import { onRequestPost as __api_enquiry_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\enquiry.js"
import { onRequestPost as __api_login_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\login.js"
import { onRequestPost as __api_logout_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\logout.js"
import { onRequestGet as __api_me_js_onRequestGet } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\me.js"
import { onRequestGet as __api_plans_js_onRequestGet } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\plans.js"
import { onRequestPost as __api_request_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\request.js"
import { onRequestPost as __api_signup_js_onRequestPost } from "C:\\Users\\GG\\OneDrive\\Desktop\\Delete\\Claude-Playground\\export-out-of-india\\functions\\api\\signup.js"

export const routes = [
    {
      routePath: "/api/admin/overview",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_overview_js_onRequestGet],
    },
  {
      routePath: "/api/admin/status",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_status_js_onRequestPost],
    },
  {
      routePath: "/api/enquiry",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_enquiry_js_onRequestPost],
    },
  {
      routePath: "/api/login",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_login_js_onRequestPost],
    },
  {
      routePath: "/api/logout",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_logout_js_onRequestPost],
    },
  {
      routePath: "/api/me",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_me_js_onRequestGet],
    },
  {
      routePath: "/api/plans",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_plans_js_onRequestGet],
    },
  {
      routePath: "/api/request",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_request_js_onRequestPost],
    },
  {
      routePath: "/api/signup",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_signup_js_onRequestPost],
    },
  ]
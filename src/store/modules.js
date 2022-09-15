import auth from "@/modules/auth/store/index";
import partner from "@/modules/partner/store/index";
import request from "./requests-store";
import assents from "./assents";
import { stores as mainModules } from "@/modules/main";

export default {
  auth,
  request,
  partner,
  assents,
  ...mainModules,
};

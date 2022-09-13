<template>
  <div class="bg-pink">
    <div class="q-pa-md absolute-center">
      <q-spinner color="pink" size="10em" :thickness="10" />
    </div>
  </div>
</template>

<script>
import { setLoginRoute } from "@/modules/partner/storage";
import checkAuth from "@/router/middleware/checkAuth";
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";

export default {
  name: "ConfigRedirectComponent",

  setup() {
    const userLogged = ref(false),
      route = useRoute(),
      router = useRouter(),
      path = route.fullPath;

    onMounted(async () => {
      userLogged.value = await checkAuth();

      const parentSlug = path.split("/")[1],
        accessPath = path.replace(`/${parentSlug}/redirect`, ""),
        onlyPath = accessPath.split("#")[0];

      if (userLogged.value && !accessPath.includes("#"))
        router.push({ path: onlyPath });
      else if (userLogged.value && accessPath.includes("#")) {
        setLoginRoute(accessPath);
        router.push({ path: onlyPath });
      } else {
        setLoginRoute(accessPath);
        router.push({ path: `${parentSlug}/login` });
      }
    });
  },
};
</script>

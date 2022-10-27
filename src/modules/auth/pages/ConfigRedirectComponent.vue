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
      router = useRouter();

    onMounted(async () => {
      userLogged.value = await checkAuth();

      const parentSlug = route.params.slug,
        accessPath = `/` + route.fullPath.split("/").pop(),
        onlyPath = accessPath.split("#").shift();

      if (userLogged.value) {
        if (accessPath.includes("#")) setLoginRoute(accessPath);
        router.push({ path: onlyPath });
      } else {
        setLoginRoute(accessPath);
        router.push({ path: `/${parentSlug}/login` });
      }
    });
  },
};
</script>

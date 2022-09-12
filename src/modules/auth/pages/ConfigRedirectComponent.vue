<template>
  <div class="bg-pink">
    <div class="q-pa-md absolute-center">
      <q-spinner color="pink" size="10em" :thickness="10" />
    </div>
  </div>
</template>

<script>
import checkAuth from "@/router/middleware/checkAuth";
import { setLoginRoute } from "@/modules/partner/storage";
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";

export default {
  name: "ConfigRedirectComponent",

  setup() {
    const userLogged = ref(false),
      route = useRoute(),
      router = useRouter(),
      path = route.fullPath.split("/").pop();

    onMounted(async () => {
      userLogged.value = await checkAuth();
      if (userLogged.value && !path.includes("#")) router.push({ name: path });
      else if (userLogged.value && path.includes("#")) {
        setLoginRoute(path);
        router.push({ name: path.split("#").shift() });
      } else {
        setLoginRoute(path);
        router.push({ name: "login" });
      }
    });
  },
};
</script>

<template>
  <div class="bg-pink">
    <div class="q-pa-md absolute-center">
      <q-spinner color="pink" size="10em" :thickness="5" />
    </div>
  </div>
</template>
<script setup>
import checkAuth from "@/router/middleware/checkAuth";
import { useRoute, useRouter } from "vue-router";
import { defineComponent, onMounted } from "vue";
import { setLoginRoute } from "@/modules/partner/storage";

defineComponent({
  name: "ConfigRedirectComponent"
});

const route = useRoute();
const router = useRouter();

const fullPath = route.fullPath;
const parentSlug = route.params.slug;

const getPathAfterRedirect = fullPath.split("/redirect/")[1];
const goToPath = getPathAfterRedirect?.split("#")[0];
const hasTab = getPathAfterRedirect?.split("#")[1];

// METHODS
const handleAuthenticatedUser = () => {

  if ( hasTab ) {
    setLoginRoute(getPathAfterRedirect)
  }

  switch (goToPath) {
    case 'mission':
      showFeedback()

      redirectTo({
        name: 'view-mission'
      })
    break;

    case 'missions':
      showFeedback()

      redirectTo({
        name: 'missions'
      })
    break;

    case 'commission':
      redirectTo({
        name: 'commission'
      })
    break;
  }
};

const handleUnauthenticatedUser = () => {
  redirectTo({
    name: 'login',
    params: { slug: parentSlug }
  })
}

const redirectTo = (routerProps) => {
  router.push(routerProps);
}

const showFeedback = () => {
  localStorage.setItem(
    "showFeedBack",
    JSON.stringify({
      tab: goToPath,
      slug: hasTab,
    })
  );
}
// METHODS


onMounted( async () => {
  try {
    const userIsAuthenticated = await checkAuth();

    if ( userIsAuthenticated ) handleAuthenticatedUser()
    else handleUnauthenticatedUser()

  } catch (error) {
    console.log(error)
  }
})
</script>

<template>
  <q-ajax-bar
    ref="bar"
    position="top"
    color="blue-11"
    size="10px"
    skip-hijack
  />

  <q-intersection
    transition="slide-up"
    class="full-width full-height overflow-hidden"
  >
    <q-card-section v-if="inRequest">
      <register-skeleton class="full-width" />
    </q-card-section>
    <q-card-section v-else>
      <completed-register
        v-if="show_completed_register"
        :layout="sign_up_skeleton.messages.step3"
      />
      <unsuccessfully-register v-else-if="unsuccessfully_register" />
      <register
        v-else
        @submitted="createPartner"
        :layout="sign_up_skeleton.messages.step1"
        :type-person="sign_up_skeleton.partnerTypes"
      />
    </q-card-section>
  </q-intersection>
</template>
<script>
import UnsuccessfullyRegister from "@/modules/auth/pages/sign-up/components/unsuccessfullyRegister";
import CompletedRegister from "@/modules/auth/pages/sign-up/components/completedRegister";
import RegisterSkeleton from "@/modules/auth/pages/sign-up/components/registerSkeleton";
import Register from "@/modules/auth/pages/sign-up/components/register";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError } from "@/shared/helpers/notify";
import { useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import Cookies from "js-cookie";

const { useActions, useGetters } = createNamespacedHelpers("auth");

export default {
  name: "SignUp",

  components: {
    UnsuccessfullyRegister,
    CompletedRegister,
    RegisterSkeleton,
    Register,
  },

  setup() {
    const bar = ref(null),
      show_completed_register = ref(false),
      unsuccessfully_register = ref(false),
      router = useRouter(),
      inRequest = ref(true);

    const { fetchSignUpSkeleton, storeSignUp, signInAction } = useActions([
        "fetchSignUpSkeleton",
        "signInAction",
        "storeSignUp",
      ]),
      { sign_up_skeleton, approved_status } = useGetters({
        sign_up_skeleton: "getSignUpSkeleton",
        approved_status: "getSignUpCreateApprovedStatus",
      });

    bar.value = null;

    onMounted(() => {
      bar.value.start();
      fetchSignUpSkeleton().then(() => {
        inRequest.value = false;
        if (bar.value) {
          bar.value.stop();
        }
      });
    });

    const createPartner = (values) => {
      bar.value.start();
      inRequest.value = true;
      storeSignUp(values)
        .then(() => {
          if (approved_status.value === 0) {
            inRequest.value = false;
            show_completed_register.value = true;
          } else {
            inRequest.value = true;
            signInAction({
              email: values.email,
              senha: values.password,
              slug: values.slug_parent,
            })
              .then(() => {
                const searchParams = Cookies.get("route-param-search");
                if (searchParams) window.location.href = searchParams;
                else router.push({ name: "dashboard" });
              })
              .catch(() => router.push({ name: "login" }));
          }
        })
        .catch(() => {
          notifyError("notify.unprocessed_error_on_created");
          inRequest.value = false;
          unsuccessfully_register.value = true;
        })
        .finally(() => bar.value.stop());
    };

    return {
      bar,
      show_completed_register,
      unsuccessfully_register,
      inRequest,
      sign_up_skeleton,
      createPartner,
    };
  },
};
</script>

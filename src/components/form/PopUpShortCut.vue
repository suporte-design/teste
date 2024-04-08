<script>
// import { onMounted } from "vue";
import { useQuasar } from "quasar";

export default {
  name: "PopUpShortcutNotification",

  setup() {
    const $q = useQuasar();

    const baseUrl =
      "https://flipnet-assets.s3.sa-east-1.amazonaws.com/admin/public/img/install-flip/";

    const showNotification = () => {
      $q.notify({
        position: "top-right",
        color: "transparent",
        message: `
            <img src="${baseUrl}install_flip_desktop.png" style="width: 400px; margin-top: -15px;"/>
        `,
        html: true,
        timeout: 30000,
      });
    };

    // onMounted(() => showNotification());

    return {
      showNotification,
    };
  },
};
</script>

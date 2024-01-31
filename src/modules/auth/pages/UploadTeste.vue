<template>
  <div class="row">
    <div class="text-center q-ml-auto q-mr-auto" style="width: 50%;">
      <h1>Fazendo upload para o S3</h1>
      <q-file filled v-model="model" label="Selecione um arquivo" />
      <q-btn
        label="Upload"
        @click="fetchUploadContent"
        class="bg-primary color-white q-mt-md"
      />
    </div>
  </div>
</template>

<script>
const BEARER =
  "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vZmxpcC5uZXQuYnIiLCJ1c2VyIjp7ImlkIjo1MzA3LCJlbWFpbCI6ImZyaWVuZDFAZm9saXZlaS5jb20ifSwicGFydG5lcl9mYXRoZXJfaWQiOjEwNzU1LCJwYXJ0bmVyX2ZhdGhlcl9zbHVnIjoibWFyaXNhIiwicGFydG5lcl9zZWxmX2lkIjoxMDc2MSwicGFydG5lcl9zZWxmX3NsdWciOiJmcmllbmQxIiwiZXhwIjo5MjEwODY2NjU1Mn0.Mxx86EIXch8s27n6jV9fFNAPJT1me-EWfjHGDoq59Xs";

import { defineComponent, ref } from "vue";
import axios from "axios";

export default defineComponent({
  name: "UploadTeste",

  setup() {
    const model = ref(null);
    const fileData = ref({
      extension: null,
      file_type: null,
      file_size: null,
    });

    const serviceOneHeaders = {
      headers: {
        "Content-Type": "application/json",
        Authorization: BEARER,
      },
    };

    const fetchGetPresignedUrl = () => {
      return axios.post(
        "https://homapi.flip.net.br/flip-child/api/v1/generate-temporary-upload-url",
        fileData.value,
        serviceOneHeaders
      );
    };

    const fetchUploadContent = async () => {
      handleFileChange();

      await fetchGetPresignedUrl()
        .then(({ data }) => {
          axios
            .put(data.url_pre_signed, model.value, {
              headers: {
                //   "Content-Type": "binary/octet-stream",
                "Content-Disposition": "inline",
                "Content-Type": "image/png",
              },
            })
            .then((response) => {
              console.log(response);
              alert("Upload realizado com sucesso!");
            })
            .catch((error) => {
              console.log(error);
              alert("Erro ao realizar upload!");
            });
        })
        .catch((error) => console.log(error));
    };

    const handleFileChange = () => {
      const file = model.value,
        extension = file.name.split(".").pop();

      fileData.value = {
        file_type: "image",
        file_size: file.size,
        extension: `${extension}`,
      };
    };

    return {
      model,
      fetchUploadContent,
    };
  },
});
</script>

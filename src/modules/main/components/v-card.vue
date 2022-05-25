<template>
  <q-card class="course-card justify-between">
    <div class="row">
      <div class="col-lg-5 image-content">
        <img :src="img" class="course-card-image" alt="" />
      </div>
      <div class="col-lg-7">
        <q-card-section class="course-container-card-description">
          <div class="course-card-title2 text-uppercase text-grey-8">
            <span>{{ title }}</span>
          </div>
          <div class="course-card-title q-mb-sm">
            <span>{{ value }}</span>
          </div>

          <div
            class="
              course-card-description
              flex
              text-justify
              items-start
              q-m-x-auto
            "
          >
            <span>{{
              isCompacted === true
                ? description.substr(0, 60) + "..."
                : description
            }}</span>
          </div>
        </q-card-section>
      </div>
      <div
        v-if="parseFloat(data.amount) < parseFloat(item.preco)"
        class="row justify-center"
        style="width: 100%"
      >
        <q-btn
          color="black"
          class="button-select"
          :label="`${titleButton}`"
          disabled="true"
        />
      </div>
      <div v-else class="row justify-center" style="width: 100%">
        <q-btn
          color="black"
          class="button-select"
          :label="`${titleButton}`"
          @click="$emit('openModal', item)"
        />
      </div>
    </div>
  </q-card>
</template>

<script>
import { ref } from "vue";

export default {
  props: {
    title: {
      type: String,
      default: "",
    },
    img: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    titleButton: {
      type: String,
      default: "",
    },
    value: {
      type: String,
      default: "",
    },
    item: {
      type: Object,
      required: true,
    },
    data: {
      type: Object,
      required: true,
    },
  },
  setup() {
    let isCompacted = ref(true),
      windowSize = ref(parseInt(Window.innerWidth) < 700);

    return {
      isCompacted,
      windowSize,
    };
  },
};
</script>

<style lang="scss" scoped>
.course-card {
  padding: 1rem 1rem;
  margin: 10px;
  border-radius: 10px;
}

.course-card-title2 {
  font-weight: bold;
  font-size: 12pt;
}

.course-card-description,
.course-card-title {
  font-weight: bold;
  font-size: 11pt;
}

.show-more-btn {
  width: 100%;
  margin-top: 0.1rem;
  display: block;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  color: #033b8f;
}

.course-card-image {
  width: 80%;
  display: block;
  margin-left: auto !important;
  margin-right: auto !important;
}

.button-select {
  border-radius: 10px;
}

@media (max-width: 1439px) {
  .course-card-image {
    display: block;
    margin-left: auto !important;
    margin-right: auto !important;
    width: 110px;
  }
  .course-card-description,
  .course-card-title {
    font-weight: bold;
    font-size: 10pt;
  }
  .image-content {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .course-card-image {
    width: 150px;
  }
}
</style>

<template>
  <div
    class="c-section-content row no-wrap cursor-pointer"
    @click="onCourseClick"
  >
    <div class="check self-baseline q-mr-sm">
      <q-checkbox dense color="black" :model-value="finished" disable />
    </div>
    <div class="column full-width">
      <p>{{ content.title }}</p>
      <div class="row justify-between">
        <span class="self-center">
          <q-icon :name="iconName" size="1.5em" />
          <strong>{{ content.duration }} min</strong>
        </span>
        <q-btn-dropdown
          v-if="content.attachments && content.attachments.length > 0"
          icon="download"
          outline
          unelevated
          class="no-padding no-margin"
          flat
        >
          <q-list>
            <q-item
              clickable
              v-close-popup
              v-for="(att, attIndex) in content.attachments"
              @click.prevent="onAttClick(att)"
              :key="`attachments-key${attIndex}`"
              :href="att.url"
            >
              <q-item-section>
                <q-item-label>{{ att.name }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>
    </div>
  </div>
</template>
<script>
import { ref, watch, nextTick } from "vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { contentHasFinished } from "@/modules/main/pages/course/store/helpers";
import { notifyError } from "@/shared/helpers/notify";
const { useActions } = createNamespacedHelpers("course");
export default {
  props: {
    content: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    watch(props.content, () => {
      nextTick(() => {
        finished.value = contentHasFinished(props.content);
      });
    });

    let isFinished = contentHasFinished(props.content);
    const { setOpenedCourse, fetchAttachment } = useActions([
      "setOpenedCourse",
      "fetchAttachment",
    ]);

    function onCourseClick() {
      setOpenedCourse(props.content);
    }

    function downloadURI(dataUrl, filename) {
      // Construct the 'a' element
      var link = document.createElement("a");
      link.download = filename;
      link.target = "_blank";

      // Construct the URI
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();

      // Cleanup the DOM
      document.body.removeChild(link);
    }

    function onAttClick(att) {
      fetchAttachment({ id: att.id })
        .then((att) => {
          downloadURI(att, true);
        })
        .catch((reason) => {
          if (reason && reason.errors) {
            Object.values(reason.errors).forEach(notifyError);
          } else {
            notifyError();
          }
        });
    }

    const iconName = ref(null),
      finished = ref(isFinished);

    if (props.content.contentable_type.toLowerCase().match("questionary")) {
      iconName.value = "playlist_add";
    } else if (props.content.contentable_type.toLowerCase().match("text")) {
      iconName.value = "local_library";
    } else {
      iconName.value = "play_arrow";
    }

    return {
      iconName,
      finished,
      onAttClick,
      onCourseClick,
    };
  },
};
</script>

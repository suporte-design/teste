<template>
  <q-slide-item left-color="blue" @left="onLeft">
    <template v-if="message.read_at === null" v-slot:left>
      <q-icon name="done" />
    </template>
    <q-item
      :to="routeName() || void 1"
      :class="itemClass + ` ${!!message.read_at ? 'notify-ready' : ''}`"
      @click="setItemAsReady"
      clickable
    >
      <q-item-section v-if="showIcon" avatar>
        <q-icon v-if="message.read_at" name="checked" class="block"></q-icon>
        <q-icon v-else name="radio_button_unchecked" class="block"></q-icon>
      </q-item-section>
      <q-item-section class="full-width">
        <q-item-label class="text-cs-title">{{
          message.notify_title
        }}</q-item-label>
        <q-item-label
          v-if="expandMessage"
          class="full-width text-cs-subtitle text-justify"
          v-html="getContentFormatted()"
        ></q-item-label>
        <q-item-label
          v-else
          lines="1"
          class="full-width text-cs-subtitle"
          v-html="getContentFormatted()"
        ></q-item-label>
        <q-item-section class="q-ml-auto text-cs-subtitle" side>{{
          dateFormatted
        }}</q-item-section>
      </q-item-section>
    </q-item>
  </q-slide-item>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError, notifyInfo } from "@/shared/helpers/notify";
import moment from "moment";

const { useActions } = createNamespacedHelpers("notifications");

export default {
  name: "MessageItem",

  props: {
    itemClass: {
      type: String,
    },
    message: {
      type: Object,
      required: true,
    },
    showIcon: {
      type: Boolean,
      required: true,
    },
    expandMessage: {
      type: Boolean,
      required: true,
    },
  },

  setup(props) {
    const { putNotificationAsReadAction } = useActions([
      "putNotificationAsReadAction",
    ]);

    const setItemAsReady = (action = null) => {
      if (props.message.read_at) return action ? action() : null;

      putNotificationAsReadAction(props.message)
        .then(() => {
          notifyInfo("notifications.readySuccess");
        })
        .catch(() => {
          notifyError("notifications.readyError");
        })
        .finally(() => {
          if (action) action();
        });
    };

    let startTime = moment(props.message.start_date);
    const dateFormatted = startTime.isSame(new Date(), "day")
      ? startTime.calendar()
      : startTime.format("LL");

    const getContentFormatted = () => {
        if (typeof props.message.content === "object") {
          if (
            props.message.content &&
            Object.prototype.hasOwnProperty.call(props.message.content, "body")
          ) {
            return props.message.content.body;
          } else return null;
        } else {
          return props.message.content;
        }
      },
      routeName = () => {
        if (typeof props.message.content === "object") {
          if (
            props.message.content &&
            Object.prototype.hasOwnProperty.call(
              props.message.content,
              "route_name"
            )
          ) {
            return { name: props.message.content.route_name };
          }
        }
        return null;
      };

    return {
      dateFormatted,
      routeName,
      setItemAsReady,
      getContentFormatted,
      onLeft({ reset }) {
        setItemAsReady(reset);
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.text-cs-subtitle {
  font-weight: 300 !important;
  max-width: 900px;
}
.notify-ready {
  opacity: 0.5;
}
</style>

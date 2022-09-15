<template>
  <div class="column">
    <label class="uk-form-label uk-text-uppercase">
      {{ label }}
    </label>
    <div :id="elID" class="uk-date-ranger-picker uk-input">
      <i class="fa fa-calendar"></i>&nbsp;
      <span></span>
      <i class="fa fa-caret-down"></i>
    </div>
  </div>
</template>

<script>
import { onMounted } from "vue";
import moment from "moment";

/**
 * default date type format
 * @type {string}
 */
const DEF_DATA_FORMAT = "YYYY-MM-DD";

export { DEF_DATA_FORMAT };

// eslint-disable-next-line no-unused-vars
import initialize_picker from "daterangepicker/daterangepicker";
import i18n from "@/i18n";
const { t } = i18n.global;

export default {
  name: "DateRangePicker",

  emits: ["picked"],

  props: {
    data_value: {
      type: Object,
      default: () => {
        return {
          start: moment(),
          end: moment().add(6, "month"),
        };
      },
    },

    ranges: {
      type: Object,
      default: () => ({
        [t("forms.date_rage_picker.last_day")]: [
          moment().subtract(1, "days"),
          moment().endOf("day"),
        ],
        [t("forms.date_rage_picker.last_15_days")]: [
          moment().subtract(15, "days"),
          moment(),
        ],
        [t("forms.date_rage_picker.last_30_days")]: [
          moment().subtract(30, "days"),
          moment(),
        ],
        [t("forms.date_rage_picker.last_60_days")]: [
          moment().subtract(60, "days"),
          moment(),
        ],
      }),
    },
    output_format: {
      type: String,
      default: DEF_DATA_FORMAT,
    },
    label: {
      type: String,
    },
    name: {
      type: String,
    },
    options: {
      default: null,
    },
  },

  setup(props, root) {
    const elID = props.name + "_ID_" + +new Date();

    const elRef = () => {
        return window.$(`#${elID}`);
      },
      inputLabelFormat = (start, end) => {
        elRef()
          .find("span")
          .html(
            start.format("MMMM D, YYYY") + " - " + end.format("MMMM D, YYYY")
          );
      },
      handleInputChange = () => {
        let data_picker = elRef().data("daterangepicker");

        root.emit("picked", {
          name: props.name,
          value: {
            start: data_picker.startDate
              .startOf("day")
              .format(props.output_format),
            end: data_picker.endDate.endOf("day").format(props.output_format),
          },
        });
      },
      getDataPickerConf = () => {
        return Object.assign(
          {
            startDate: props.data_value.start,
            endDate: props.data_value.end,
            showCustomRangeLabel: true,
            maxSpan: { days: 60 },
            maxDate: moment(),
            locale: {
              customRangeLabel: t("forms.date_rage_picker.customization"),
            },
            ranges: props.ranges,
          },
          props.options || {}
        );
      };

    onMounted(() => {
      elRef().daterangepicker(getDataPickerConf(), inputLabelFormat);
      inputLabelFormat(props.data_value.start, props.data_value.end);
      elRef().on("apply.daterangepicker", () => {
        handleInputChange();
      });
      handleInputChange();
    });

    return {
      elID,
    };
  },
};
</script>

<style lang="scss">
@import "daterangepicker";
.applyBtn,
.cancelBtn {
  background: white;
  border: 1px solid;
  color: #494949;
}
</style>
<style scoped lang="scss">
.uk-date-ranger-picker {
  width: fit-content;
  background: #fff;
  color: #1d3b4a;
  padding: 8px;
  line-height: 18px;
  border-radius: 4px;
  border-width: 0 1px 3px;
  font-size: 14px;
  &.uk-input {
    line-height: 23px !important;
  }
}
.mobile {
  .uk-date-ranger-picker {
    width: 100%;
  }
}
</style>

<template>
  <page-title
      class="q-mb-lg"
      :skeleton="false"
      :tooltip="$t('my_points.award.title')"
      :title="$t('my_points.award.title')"
      :title-class="{ 'bg-transparent no-box-shadow': true }"/>
  <widgets-container />
  <rewards />
</template>
<script>
import PageTitle from "../../components/page-title";
import WidgetsContainer from "./components/widgetsContainer";
import Rewards from "./components/rewards";
export default {
  components: {Rewards, WidgetsContainer, PageTitle}
}
</script>
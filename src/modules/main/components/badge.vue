<template>
  <div>
    <q-tooltip class="bg-grey-1 default-shadow" :offset="[10, 10]">
      <div class="bg-grey-1 card-tooltip">
        <span class="text-weight-medium text-subtitle2"
          >Seu cluster é Bronze</span
        >
        <p class="text-subtitle2 text-grey-7">
          Your daily activity has been above 50% for 14 days in a row.
        </p>
      </div>
    </q-tooltip>
    <div class="hexagon cursor-pointer" :style="{ zoom: size }">
      <div class="hexagon-shape content-panel">
        <div class="hexagon-shape-inner"></div>
      </div>
      <div class="hexagon-content">
        <q-btn round color="white" class="badge">
          <span class="text-negative">15</span>
        </q-btn>
        <div class="content-title">
          <q-icon :name="iconName" size="4em" :color="iconColor"></q-icon>
        </div>
        <div class="content-sub"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Badge",
  
  props: {
    iconName: {
      type: String,
      default: "whatshot",
    },
    iconColor: {
      type: String,
      default: "white",
    },
    size: {
      type: String,
      default: ".5",
    },
  },
};
</script>

<style scoped>
.card-tooltip {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.hexagon {
  position: relative;
  display: inline-block;
  width: 120px;
  height: 120px;
  /* border style */
  /* theme */
}

.hexagon .badge {
  position: absolute;
  top: 0;
  right: 0;
}
.hexagon .hexagon-shape {
  position: absolute;
  top: -90px;
  left: -60px;
  overflow: hidden;
  display: inline-block;
  margin: 48px 0;
  width: 240px;
  height: 208px;
  -webkit-transform: rotate(-30deg) skewX(30deg) scale(0.5);
  -moz-transform: rotate(-30deg) skewX(30deg) scale(0.5);
  -ms-transform: rotate(-30deg) skewX(30deg) scale(0.5);
  -o-transform: rotate(-30deg) skewX(30deg) scale(0.5);
  transform: rotate(-30deg) skewX(30deg) scale(0.5);
  border-radius: 18px;
}
.hexagon .hexagon-shape *,
.hexagon .hexagon-shape *:before {
  display: block;
  overflow: hidden;
  width: inherit;
  height: inherit;
  border-radius: inherit;
}
.hexagon .hexagon-shape .hexagon-shape-inner {
  -webkit-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -moz-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -ms-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -o-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  opacity: 1;
}
.hexagon .hexagon-shape:first-child .hexagon-shape-inner:before {
  -webkit-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -moz-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -ms-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  -o-transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  transform: skewX(-30deg) rotate(60deg) skewX(30deg);
  background: #ff4949;
  content: "";
}
.hexagon .hexagon-content {
  position: absolute;
  top: 7px;
  left: 0;
  width: 100%;
  height: calc(100% - 10px);
  display: flex;
  justify-content: center;
  align-items: center;
}
.hexagon .hexagon-content .content-title {
  position: relative;
  -webkit-font-smoothing: antialiased;
}
</style>

<template>
  <q-card class="course-card column justify-between items-center">
    <div class="course-card-title">
      <span>{{ title }}</span>
    </div>
    <div class="course-card-title">
      <span>{{ value }}</span>
    </div>
    <q-card-section class="course-container-card-image q-m-x-auto">
      <q-img class="course-card-image q-m-x-auto" :src="img" alt="" />
    </q-card-section>
    <q-card-section class="course-container-card-description">
      <div class="course-card-description flex items-start q-m-x-auto">
        <span>{{ (isCompacted === true) ? description.substr(0, 99) + '...' : description }}</span>
      </div>
      <span v-if="isCompacted" @click="windowSize ? isCompacted = !isCompacted : $emit('openDetails', item)" class="show-more-btn">VER MAIS</span>
      <span v-else @click="isCompacted = !isCompacted" class="show-more-btn">VER MENOS</span>
    </q-card-section>
    <q-card-section v-if="parseFloat(data.amount) < parseFloat(item.preco)" class="course-card-button flex items-center justify-center q-p-none">
      <q-btn color="black" :label="`${titleButton}`" style="background-color: #000" disabled="true"/>
    </q-card-section>
    <q-card-section v-else class="course-card-button flex items-center justify-center q-p-none">
      <q-btn color="black" :label="`${titleButton}`" @click="$emit('openModal', item)"/>
    </q-card-section>
  </q-card>
</template>

<script>
import { ref } from 'vue'

export default {
  props: {
    title: {
      type: String,
      default: '',
    },
    img: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    titleButton: {
      type: String,
      default: '',
    },
    value: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      required: true
    },
    data: {
      type: Object,
      required: true
    }
  },
  setup() {
    let isCompacted = ref(true),
        windowSize = ref(parseInt(Window.innerWidth) < 700)
    
    return {
      isCompacted,
      windowSize
    }
  }
}
</script>

<style lang="scss" scoped>
.course-card,
.course-card-title,
.course-card-image,
.course-card-title span,
.course-container-card-description,
.course-card-description span,
.course-card-button {
  width: 100%;
}

.course-container-card-image,
.course-card-user-rate,
.course-card-button button{
  width: 80%;
}

.course-card {
  height: 100%;
  padding: 1rem 0;
  margin: 1rem auto;
  border-radius: 10px;
}

.course-card-description,
.course-card-title span {
  font-weight: bold;
}

.course-card-title {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  span {
    height: 20%;
    text-align: center;
    color: rgba(0,0,0,0.7);
    font-size: 1.6rem;
  }
}

.course-container-card-image {
  width: 100%;
  height: initial;
}

.course-card-description {
  width: 100%;
  span {
    text-align: center;
    font-size: 0.8rem;
  }
}


.show-more-btn {
  width: 100%;
  margin-top: 2rem;
  margin-bottom: -1rem;
  display: block;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  color: #033b8f;
}

.course-card-button {
  height: 60px;
  button {
    width: 100%;
    height: 80%;
    border-radius: 8px;
    font-size: 0.42rem;
    font-weight: bold;
  }
}

@media (min-width: 330px) {
  .course-card-description {
    span {
      font-size: 1rem;
    }
  }

  .course-card-button {
    height: 70px;
    button {
      font-size: 0.7rem;
    }
  }
}

@media (min-width: 576px) {
  .course-card {
    width: 100%;
    height: 60%;
    min-height: 60%;
  }

  .course-card-title {
    height: 12%;
    span {
      font-size: 1.3rem;
    }
  }

  .course-container-card-image {
    height: 30%;
    padding: 0 auto;
  }

  .course-card-image {
    margin: 1rem auto 0;
  }

  .course-card-description {
    span {
      text-align: start;
      height: 100px;
      font-size: 0.8rem;
    }
  }

  .course-card-button {
    height: 70px;
    button {
      font-size: 0.5rem;
      border-radius: 8px;
    }
  }
}

@media (min-width: 700px) {
  .course-card {
    width: 40%;
  }
}

@media (min-width: 1200px) {
  .course-card {
    width: 30%;
    height: 300px;
    position: relative;
    display: inline-block;
    margin: 0.5rem;
  }

  .course-container-card-image {
    width: 50%;
    position: absolute;
    top: 0;
    left: 0
  }

  .course-card-title {
    font-size: 1rem;
    display: inline;
    z-index: 9;
  }

  .course-card-title:nth-child(1) {
    position: absolute;
    top: 8%;
    left: 44%;
    span {
      font-size: 1rem;
      font-weight: bold;
    }
  }

  .course-card-title:nth-child(2) {
    position: absolute;
    top: 20%;
    left: 44%;
    span {
      font-size: 1rem;
    }
  }

  .course-container-card-description {
    width: 60%;
    display: inline;
    position: absolute;
    font-size: 1rem;
    left: 40%;
    top: 25%;
  }

  .show-more-btn {
    width: 60%;
    display: inline;
    position: absolute;
    left: 25%;
    bottom: 0;
  }

  .course-card-button {
    width: 60%;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0;
    button {
      font-size: 0.9rem;
    }
  }
}

/*@media (min-width: 1000px) {
  .course-card-button {
    height: 90px;
    button {
      font-size: 0.7rem;
      border-radius: 10px;
    }
  }

  .course-card-title {
    span {
      height: 60px;
    }
  }

  .course-container-card-image {
    height: 30%;
  }
}

@media (min-width: 1200px) {
  .course-card-title {
    span {
      height: 35px;
    }
  }
}*/

@media (min-width: 1400px) {
  .course-card {
    width: 30%;
  }

  .course-container-card-image {
    height: 230px;
  }
}

@media (min-width: 1600px) {
  .course-card {
    width: 30%;
  }

  .course-container-card-image {
    height: 280px;
  }

  .course-card-description {
    span {
      font-size: 1rem;
    }
  }

  .course-card-button {
    button {
      font-size: 1rem;
    }
  }
}

@media (min-width: 2000px) {
  .course-container-card-image {
    height: 320px;
  }
}
</style>

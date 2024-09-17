<template>
    <div class="courses">
        <p>Independente do seu nível o <span>Flip.net</span> é para você</p>
        <h4>Oferecemos cursos gratuitos</h4>
        <div class="courses-inner"  v-if="courses?.length">
            <div class="swiper swiper-courses">
                <div class="swiper-wrapper">
                    <div v-for="( course, index ) in courses" :key="index" class="swiper-slide">
                        <div class="swiper-slide-media">
                            <img :src="course.images_videos" />
                        </div>
                    </div>
                </div>
            </div>
            <div class="course-description" v-html="courses[activeSlide].description.trim()" :key="activeSlide" />
        </div>
        <div class="controls">
            <button class="slidePrev">
                <q-icon name="chevron_left"/>
            </button>
            <button class="slideNext">
                <q-icon name="chevron_right"/>
            </button>
        </div>
        <a class="button-go-to-form">
            Quero começar agora
        </a>
    </div>
</template>
<script setup>
import { ref, defineProps, watch, onMounted } from 'vue';
import { landingPageGetCourses } from '../services';

const props = defineProps({
    swiperLoaded: Boolean
})

const courses = ref(null);
const activeSlide = ref(1);
const swiperInstance = ref(null);

watch(() => props.swiperLoaded, (newValue) => {
    if (newValue) {
        getCourses()
    }
})

// const list = [
//     {
//         title: 'Para aprender do zero',
//         description: `Aprenda desde o início como maximizar seus ganhos com a nossa plataforma. Nossos cursos gratuitos mostram as estratégias e ferramentas certas para você começar a gerar mais receita, mesmo que esteja apenas começando.`
//     },
//     {
//         title: 'Para se especializar',
//         description: 'Aprofunde seus conhecimentos e descubra novas estratégias para aumentar sua receita.'
//     },
//     {
//         title: 'Para se manter atualizado',
//         description: 'Fique por dentro das últimas tendências e melhores práticas do mercado digital.'
//     },
// ]

const initializeSwiper = () => {
    setTimeout(() => {
        swiperInstance.value = new window.Swiper('.swiper-courses', {
            speed: 1100,
            effect: "cards",
            grabCursor: true,
            spaceBetween: 20,
            longSwipesRatio: 0.2,
            initialSlide: activeSlide.value,
            on: {
                slideChange: function () {
                    activeSlide.value = this.activeIndex;
                },
                init: () => {
                    document.querySelector('.slideNext').addEventListener('click', slideNext)
                    document.querySelector('.slidePrev').addEventListener('click', slidePrev)
                }
            }
        });
    })

    const slideNext = () => swiperInstance.value.slideNext(1100)

    const slidePrev = () => swiperInstance.value.slidePrev(1100)
}

const getCourses = () => {
    landingPageGetCourses()
        .then(output => {
            const { data } = output;

            if (!data) throw new Error('Nenhum curso')

            courses.value = data

            console.log('Cursos', courses.value)

            initializeSwiper()
        })
        .catch(error => {
            console.error('Houve um erro ao buscar os cursos', error)
        })
}

onMounted(() => {
    getCourses()
})
</script>
<style scoped>
.courses {
    box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgb(209, 213, 219) 0px 0px 0px 1px inset;
    border-radius: 8px;
    padding: 3.75rem;
}

.courses > p {
    text-align: center;
    font-size: clamp(12px, 4vw, 18px);
}

.courses p > span {
    color: var(--flip-color-primary);
    font-weight: 600;
}

.course-description {
    text-transform: capitalize;
    display: -webkit-box; /* Habilita o comportamento de box flexível para o truncamento */
    -webkit-line-clamp: 10; /* Define o número máximo de linhas a serem exibidas */
    -webkit-box-orient: vertical; /* Orientação vertical para o truncamento */
    overflow: hidden; /* Esconde o conteúdo que ultrapassar o limite */
    text-overflow: ellipsis;
}

.course-description, .course-description * {
    font-size: clamp(12px, 4vw, 14px) !important;
    color: #000 !important
}

.controls {
    display: flex;
    gap: 10px;
}

.controls button {
    outline: none;
    border: none;
    background-color: #1d1e2c;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
}

.controls button :deep(.q-icon) {
    color: #fff;
}

ul h6 {
    font-weight: 600;
    font-size: clamp(13px, 3.5vw, 16px);
}

ul p {
    font-size: clamp(12px, 3.5vw, 14px);
}

.courses a {
    height: 60px;
    font-weight: 700;
    display: flex;
    justify-content: center;
    padding-left: 0px;
    max-width: 391px;
    margin: 35px auto 0px auto;
    font-size: clamp(12px, 3.5vw, 16px);
    text-transform: uppercase;
    background: transparent;
    color: var(--flip-color-primary);
    border: 1px solid var(--flip-color-primary);
    transition: 150ms background ease;
}

.courses a:hover {
    background: var(--flip-color-primary);
    color: #fff;
}

h4 {
    font-weight: 600;
    text-align: center;
    margin: 7px 0px;
    font-size: clamp(20px, 5vw, 32px);
}

.courses-inner {
    display: flex;
    align-items: center;
    gap: 65px;
    margin: 1.5rem 0px
}

.swiper {
    padding: 30px 0px;
}

.swiper-slide {
    box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px;
    border-radius: 0.5rem;
    display: grid;
    height: 380px;
    overflow: hidden;
}

.swiper-slide .swiper-slide-media>img {
    width: 100%;
    height: 100%;
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
}


@media (min-width: 599.99px) {
    .courses-inner {
        gap: 75px;
    }

    .courses-inner > div:first-child {
        width: 52%;
    }

    .courses-inner > div:last-child {
        width: 48%;
    }

    .missions {
        margin-top: 90px;
    }

    .swiper-slide {
        display: flex;
        height: 265px;
    }

    .swiper-slide .swiper-slide-media {
        width: 100%;
    }

    .swiper-slide .credits {
        margin-top: 10px
    }

    .swiper-slide .swiper-slide-media>img {
        border-top-left-radius: 0.5rem;
        border-bottom-left-radius: 0.5rem;
        border-top-right-radius: 0rem;
    }
}

.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s ease;
  }
  
  .fade-enter-from, .fade-leave-to {
    opacity: 0;
  }
</style>
<template>
    <div class="card-voucher full-height bg-white" v-if="driveList !== undefined">
        <page-title
            :floating="false"
            :title-class="{ 'title-small': true }"
            :title="$t('dashboard.drive.title')"
            :tooltip="$t('dashboard.drive.tooltip_text')"
            class="q-mb-lg"
        />
        <div class="q-px-md">
            <ul v-if="driveList" class="q-px-lg q-py-none q-my-none">
                <li class="row" v-for="( item, index ) in driveList" :key="index">
                    <a :href="item.value" target="_blank" 
                    v-if="item.value == null || typeof item.value === 'string'" >
                        <i style="font-size: 1.2rem" class="q-icon notranslate material-icons" role="img">open_in_new</i>
                        <span v-text="item.desc"/>
                    </a>
                    <a v-else :href="item.value.link" :key="index">
                        <i style="font-size: 1.2rem" class="q-icon notranslate material-icons" role="img">open_in_new</i>
                        <span v-text="item.value.description" />
                    </a>
                </li>
            </ul>
            <p class="q-mt-xl" v-text="$t('dashboard.drive.description')"/>
        </div>
    </div>
    <div v-else>
        <p>OK</p>
    </div>
</template>
<script setup>
    import {
        useActions,
    } from "vuex-composition-helpers";
    import { ref } from 'vue';
    import pageTitle from '../../../components/page-title.vue';

    const driveList = ref(undefined);

    const { fetchDrives } = useActions({
        fetchDrives: "home/fetchDrives",
    });


    const dashLastRow = () => {
        const elements = Array.from(document.querySelectorAll('#dash-last-row > div'));

        if ( elements ) {
            elements.forEach(el => {
                if ( el.classList.contains('hidden') ) el.classList.remove('hidden')
                if ( el.classList.contains('col-8') ) {
                    el.classList.remove('col-8')
                    el.classList.add('col-4')
                } else if ( el.classList.contains('col-md-8')) {
                    el.classList.remove('col-md-8')
                    el.classList.add('col-md-4')
                }
            })
        }
    }

    fetchDrives({ keys:  ["link_drive_1", "link_drive_2", "link_drive_3"] })
    .then((output) => {

        if ( typeof output === "object" ) {
            driveList.value = output

            dashLastRow()
        }   
    })
    .catch((err) => {
        console.error('Houve um erro', err)
    })
</script>
<style scoped>
ul {
    width: 100%;
    display: grid;
    gap: 15px
}

li {
    display: flex;
    justify-content: start;
}

li a {
    width: 100%;
    border-radius: 4px;
    border: 1px solid var(--flip-color-dark-1);
    text-align: left;
    min-height: 50px;
    padding: 15px 15px;
    color: #000;
    display: flex;
    gap: 10px;
    align-items: center;
    text-decoration: none;
}
</style>
import dialogBlog from '../components/dialogBlog.vue';

export const showDialogLandingPage = ($q) => {
    return $q.dialog({
        component: dialogBlog,
    })
}
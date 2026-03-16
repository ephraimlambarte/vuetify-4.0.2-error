import './bootstrap';
import '../css/app.css';
import { createApp, h } from 'vue'
import { createInertiaApp, usePage } from '@inertiajs/vue3';
import vuetify from '@/vuetify';
import MyLayout from '@/Layouts/MyLayout.vue';

const page = usePage();
const appName = import.meta.env.VITE_APP_NAME || 'OC';

createInertiaApp({
    title: (title) => `${title} - ${'test' || appName}`,
    resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.vue', { eager: true })
        let page = pages[`./Pages/${name}.vue`];

        page.default.layout = MyLayout;
        return page;
    },
    setup({ el, App, props, plugin }) {
        createApp({ render: () => h(App, props) })
            .use(plugin)
            .use(vuetify)
            .mount(el)
    },
})
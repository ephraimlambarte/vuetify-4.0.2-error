// Vuetify
import { createVuetify } from "vuetify";
import "vuetify/styles";
import { VDateInput } from 'vuetify/labs/VDateInput';
import { VFileUpload } from 'vuetify/labs/VFileUpload';
import { VMaskInput } from 'vuetify/labs/VMaskInput';

const vuetify = createVuetify({
    theme: {
        defaultTheme: "dark",
        themes: {
            dark: {
                colors: {
                    primary: '#78B9B5',
                    selected_link_background: '#6d6b6bff',
                    regular_breadcrumb: '#3685dfff',
                    hover_breadcrumb: '#6d46acff',
                    disabled_breadcrumb: '#949494ff'
                },
            }
        }
    },
    components: {
        VDateInput,
        VFileUpload,
        VMaskInput,
    },
    options: {
        customProperties: true
    }
});

export default vuetify;
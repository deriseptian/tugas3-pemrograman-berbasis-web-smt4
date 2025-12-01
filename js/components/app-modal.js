Vue.component('app-modal', {
    template: '#tpl-modal',
    props: {
        title: String,
        // Properti ini yang mengontrol tampilan modal
        isOpen: Boolean 
    },
    methods: {
        closeModal() {
            this.$emit('close'); 
        }
    }
});
// js/components/status-badge.js (Sudah Diperbaiki)

Vue.component('status-badge', {
    template: '#tpl-badge',
    props: {
        qty: {
            type: Number,
            required: true
        },
        safety: {
            type: Number,
            required: true
        },
        // Prop untuk catatan (tooltip)
        catatan: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            showTooltip: false 
        };
    },
    computed: {
        statusText() {
            if (this.qty === 0) return 'Kosong';
            if (this.qty < this.safety) return 'Menipis';
            return 'Aman';
        },
        statusClass() {
            if (this.qty === 0) return 'status-kosong';
            if (this.qty < this.safety) return 'status-menipis';
            return 'status-aman';
        },
        statusIcon() {
            if (this.qty === 0) return '<i class="fas fa-exclamation-triangle"></i>';
            if (this.qty < this.safety) return '<i class="fas fa-exclamation-circle"></i>';
            return '<i class="fas fa-check-circle"></i>';
        }
    }
});
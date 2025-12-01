Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: {
        items: {
            type: Array,
            required: true
        },
        upbjjlist: Array,
        kategorilist: Array
    },
    data() {
        return {
            // ... (data lainnya tetap) ...
            filterUpbjj: '',
            filterKategori: '',
            filterKritis: false,
            sortKey: 'judul',
            sortOrder: 1, 
            
            // Data untuk CRUD
            isModalOpen: false,
            isEditing: false,
            currentEditItem: null,
            
            // Form Data
            newItem: {
                kode: '', judul: '', kategori: '', upbjj: 'Jakarta', lokasiRak: 'R4-Z9', 
                harga: 0, qty: 0, safety: 0, catatanHTML: 'Data Baru'
            },
            validationError: null,
        };
    },
    // ... (filters, computed property tetap) ...
    filters: {
        formatRupiah(value) {
            if (typeof value !== "number") return value;
            return "Rp " + value.toLocaleString('id-ID');
        },
        formatQty(value) {
            if (typeof value !== "number") return value;
            return value.toLocaleString('id-ID') + " buah";
        }
    },
    
    computed: {
        filteredStok() {
            let data = this.items.slice();
            if (this.filterKritis) {
                data = data.filter(item => item.qty < item.safety || item.qty === 0);
            }
            if (this.filterUpbjj) {
                data = data.filter(item => item.upbjj === this.filterUpbjj);
            }
            if (this.filterUpbjj && this.filterKategori) {
                data = data.filter(item => item.kategori === this.filterKategori);
            }
            return data;
        },
        filteredAndSortedStok() {
            let data = this.filteredStok.slice();
            data.sort((a, b) => {
                let aVal, bVal;
                if (this.sortKey === 'judul') {
                    aVal = a.judul.toLowerCase();
                    bVal = b.judul.toLowerCase();
                    return aVal.localeCompare(bVal) * this.sortOrder;
                }
                aVal = a[this.sortKey];
                bVal = b[this.sortKey];
                return (aVal - bVal) * this.sortOrder;
            });
            return data;
        },
        modalTitle() {
            return this.isEditing ? 'Perbaharui Data Bahan Ajar' : 'Tambah Data Bahan Ajar Baru';
        }
    },

    methods: {
        // Metode baru untuk menangani penutupan modal dan reset state
        closeModalHandler() {
            this.isModalOpen = false;
            this.isEditing = false;
            this.currentEditItem = null;
            this.validationError = null;
            // Opsional: Reset form newItem jika diperlukan, tapi form sudah terikat ke data model
        },
        
        resetFilters() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterKritis = false;
            this.sortKey = 'judul';
            this.sortOrder = 1;
        },

        // --- CRUD Aksi ---
        
        openCreateModal() {
            this.isEditing = false;
            this.newItem = {
                kode: '', judul: '', kategori: '', upbjj: 'Jakarta', lokasiRak: 'R4-Z9', 
                harga: 0, qty: 0, safety: 0, catatanHTML: 'Data Baru'
            };
            this.isModalOpen = true;
            this.validationError = null;
        },
        
        openEditModal(item) {
            this.isEditing = true;
            this.currentEditItem = Object.assign({}, item); 
            this.isModalOpen = true;
            this.validationError = null;
        },

        deleteItem(item) {
            if (confirm(`Yakin ingin menghapus data: ${item.judul} (${item.kode})?`)) {
                this.$emit('delete-item', item.kode);
                alert(`Data ${item.judul} berhasil dihapus.`);
            }
        },

        handleFormSubmit() {
            const data = this.isEditing ? this.currentEditItem : this.newItem;

            if (!data.kode || !data.judul || !data.kategori || data.qty === null || data.safety === null) {
                this.validationError = "Semua field wajib diisi.";
                return;
            }

            if (this.isEditing) {
                this.$emit('update-item', data); 
                alert(`Data ${data.judul} berhasil diperbaharui.`);
            } else {
                this.$emit('create-item', data); 
                alert(`Data ${data.judul} berhasil ditambahkan.`);
            }

            // Panggil handler penutupan modal setelah submit sukses
            this.closeModalHandler(); 
        },
        
        changeSort(key) {
            if (this.sortKey === key) {
                this.sortOrder = this.sortOrder * -1;
            } else {
                this.sortKey = key;
                this.sortOrder = 1;
            }
        }
    },
    
    watch: {
        filterUpbjj() {
            this.filterKategori = ''; 
        },
        isModalOpen(newVal) {
             // Watcher ini sudah tidak terlalu diperlukan karena ada closeModalHandler, 
             // tapi bisa dipertahankan untuk membersihkan state jika modal ditutup oleh cara lain.
             if (!newVal) {
                 this.currentEditItem = null;
             }
        }
    }
});
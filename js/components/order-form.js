Vue.component('order-form', {
    template: '#tpl-order',
    props: {
        paketlist: { // Daftar paket bahan ajar
            type: Array,
            required: true
        },
        ekspedisilist: { // Daftar pengiriman (ekspedisi)
            type: Array,
            required: true
        }
    },
    data() {
        return {
            // Data Model untuk Formulir Pemesanan
            orderData: {
                nim: '',
                nama: '',
                alamat: '',
                paketKode: '',
                ekspedisiKode: '',
                tanggalPesan: new Date().toISOString().substr(0, 10),
            },
            validationError: null,
            isSubmitting: false,
        };
    },
    filters: {
        formatRupiah(value) {
            if (typeof value !== "number") return 'Rp 0';
            return "Rp " + value.toLocaleString('id-ID');
        },
    },
    computed: {
        // Detail Paket yang dipilih
        selectedPackageDetail() {
            return this.paketlist.find(p => p.kode === this.orderData.paketKode);
        },
        // Total Harga yang dihitung dari paket yang dipilih
        totalHarga() {
            return this.selectedPackageDetail ? this.selectedPackageDetail.harga : 0;
        },
        // Detail isi paket untuk ditampilkan di bawah select
        packageContentList() {
            return this.selectedPackageDetail ? this.selectedPackageDetail.isi.join(', ') : 'Pilih paket untuk melihat detail isi.';
        }
    },
    methods: {
        // Menangani Proses Pemesanan
        handleOrderSubmit() {
            this.validationError = null;
            if (!this.orderData.nim || !this.orderData.nama || !this.orderData.paketKode || !this.orderData.ekspedisiKode) {
                this.validationError = "Harap lengkapi NIM, Nama, Paket, dan Ekspedisi.";
                return;
            }

            if (!this.selectedPackageDetail) {
                 this.validationError = "Paket tidak valid.";
                 return;
            }

            this.isSubmitting = true;

            const finalOrderData = {
                ...this.orderData,
                totalHarga: this.totalHarga,
                paketNama: this.selectedPackageDetail.nama,
                // Simulasi pengiriman data
            };
            
            // Emit event ke root app untuk menangani order baru
            this.$emit('order-created', finalOrderData);

            // Reset form
            this.orderData = {
                nim: '', nama: '', alamat: '', paketKode: '', ekspedisiKode: '',
                tanggalPesan: new Date().toISOString().substr(0, 10),
            };
            
            alert(`Pemesanan paket ${finalOrderData.paketNama} berhasil dibuat. Total: ${this.totalHarga | formatRupiah}.`);
            this.isSubmitting = false;
        }
    },
    // Watcher: Jika diperlukan untuk notifikasi atau validasi khusus (misal: NIM format)
    watch: {
        'orderData.nim'(newNim) {
            // Contoh validasi format NIM sederhana
            if (newNim && newNim.length > 9) {
                console.warn("NIM terlalu panjang, maksimal 9 digit.");
            }
        }
    }
});
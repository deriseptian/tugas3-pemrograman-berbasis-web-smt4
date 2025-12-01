Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: {
        trackingdata: Array, // Data array tracking
        paketlist: Array, // Daftar paket untuk form
        pengirimanlist: Array // Daftar pengiriman untuk form
    },
    data() {
        return {
            // Form Tambah DO
            newDO: {
                nim: '',
                nama: '',
                tanggalKirim: new Date().toISOString().substr(0, 10),
            },
            selectedEkspedisi: '',
            selectedPaket: '',
            
            // Tracking
            searchKey: '', // Key pencarian (Nomor DO atau NIM)
            currentTracking: null,
            searchAttempted: false,
            
            // Tambah Progress
            showProgressForm: false,
            newProgress: '',
        };
    },
    filters: {
        formatRupiah(value) { // [cite: 169]
            if (typeof value !== "number") return value;
            return "Rp " + value.toLocaleString('id-ID');
        },
        formatTanggalKirim(dateString) { // [cite: 168]
            if (!dateString) return '';
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            return new Date(dateString).toLocaleDateString('id-ID', options);
        }
    },
    computed: {
        // Penomoran DO Otomatis [cite: 154, 155, 156, 157]
        nextDONumber() {
            const year = new Date().getFullYear();
            const lastSequence = this.trackingdata.reduce((max, item) => {
                const match = item.nomorDO.match(/DO\d{4}-(\d+)/); 
                return match ? Math.max(max, parseInt(match[1])) : max;
            }, 0);
            
            const nextSequence = lastSequence + 1; 
            return `DO${year}-${String(nextSequence).padStart(4, '0')}`;
        },
        
        detailPaket() { // [cite: 166]
            return this.paketlist.find(p => p.kode === this.selectedPaket);
        }
    },
    methods: {
        // --- CRUD Aksi ---
        tambahDO() { // [cite: 153]
            if (!this.detailPaket || !this.selectedEkspedisi || !this.newDO.nim || !this.newDO.nama) {
                alert("Harap lengkapi semua field yang wajib diisi. (Validasi Sederhana)"); // [cite: 170]
                return;
            }
            
            const newDOData = {
                nomorDO: this.nextDONumber, // [cite: 154]
                nim: this.newDO.nim, // [cite: 161]
                nama: this.newDO.nama, // [cite: 162]
                ekspedisi: this.selectedEkspedisi, // [cite: 163]
                tanggalKirim: this.newDO.tanggalKirim, // [cite: 167]
                paket: this.detailPaket.kode, // [cite: 164]
                total: this.detailPaket.harga, // [cite: 169]
                perjalanan: [
                    { waktu: new Date().toLocaleString(), keterangan: `DO Dibuat: ${this.detailPaket.nama}` }
                ],
                status: 'Dikirim',
            };

            this.$emit('create-do', newDOData); // Emit ke root app

            // Reset form
            this.newDO = { nim: '', nama: '', tanggalKirim: new Date().toISOString().substr(0, 10) };
            this.selectedEkspedisi = '';
            this.selectedPaket = '';
            
            alert(`DO ${newDOData.nomorDO} berhasil ditambahkan.`);
        },
        
        // --- Tracking Aksi ---
        cariDO() {
            this.searchAttempted = true;
            this.currentTracking = null;
            const key = this.searchKey.trim();

            const result = this.trackingdata.find(item => item.nomorDO === key || item.nim === key); // [cite: 149, 150]
            
            if (result) {
                this.currentTracking = {
                    ...result,
                    // Urutkan perjalanan terbaru di atas
                    perjalanan: result.perjalanan.sort((a, b) => new Date(b.waktu) - new Date(a.waktu))
                };
            } else {
                alert("Nomor DO/NIM tidak ditemukan.");
            }
        },
        
        // Menambah Status Progress [cite: 171]
        tambahProgress() {
            if (!this.newProgress || !this.currentTracking) return;

            const progress = {
                waktu: new Date().toLocaleString(), // [cite: 172]
                keterangan: this.newProgress // [cite: 172]
            };
            
            this.$emit('add-progress', { nomorDO: this.currentTracking.nomorDO, progress: progress });

            // Update tampilan lokal
            this.currentTracking.perjalanan.unshift(progress); 
            this.newProgress = '';
            this.showProgressForm = false;
        }
    },
    watch: {
        // Watcher 1: Clear/Reset Pencarian (Keyboard 'Esc') [cite: 152]
        searchKey(newVal) {
            if (newVal === '') {
                this.currentTracking = null;
                this.searchAttempted = false;
            }
        }
        // Watcher 2 tidak diperlukan untuk memenuhi minimal 2 karena sudah ada di root app
    }
});
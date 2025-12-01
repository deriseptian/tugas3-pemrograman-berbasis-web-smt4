// js/app.js (Sudah Diperbaiki)

var app = new Vue({
    el: '#app',
    data: {
        tab: 'stok', // Initial state
        state: {
            upbjjList: [],
            kategoriList: [],
            pengirimanList: [],
            paket: [],
            stok: [],
            tracking: []
        }
    },
    methods: {
        // --- Event Handlers untuk CRUD Stok ---
        handleCreateItem(newItem) {
            this.state.stok.push(Object.assign({}, newItem));
        },
        handleUpdateItem(updatedItem) {
            const index = this.state.stok.findIndex(item => item.kode === updatedItem.kode);
            if (index !== -1) {
                Vue.set(this.state.stok, index, updatedItem);
            }
        },
        handleDeleteItem(kode) {
            this.state.stok = this.state.stok.filter(item => item.kode !== kode);
        },

        // --- Event Handlers untuk Tracking DO ---
        handleCreateDO(newDOData) {
            this.state.tracking.push(newDOData);
        },
        handleAddProgress({ nomorDO, progress }) {
            const doItem = this.state.tracking.find(item => item.nomorDO === nomorDO);
            if (doItem) {
                doItem.perjalanan.unshift(progress);
                Vue.set(doItem, 'perjalanan', doItem.perjalanan); 
            }
        },
        
        handleNewOrderCreated(orderData) {
            // Metode ini dipanggil ketika komponen order-form berhasil membuat pesanan baru
            console.log("Pesanan Baru Dibuat:", orderData);
            alert(`Pesanan baru untuk ${orderData.nama} berhasil dicatat.`);
            // Dalam aplikasi nyata, logika di sini akan memanggil API atau menambahkan data ke state yang sesuai.
        }
    },
    created() {
        // Ambil data JSON saat aplikasi dibuat
        apiService.fetchAllData().then(data => {
            this.state.upbjjList = data.upbjjList || [];
            this.state.kategoriList = data.kategoriList || [];
            this.state.pengirimanList = data.pengirimanList.map(item => ({ 
                ...item, 
                ekspedisi: item.kode === 'REG' ? 'JNE Regular' : 'JNE Express' 
            })) || [];
            this.state.paket = data.paket || [];
            this.state.stok = data.stok.map(item => ({ ...item }));
            this.state.tracking = data.tracking.map(item => { 
                 if (item.nomorDO) return item;
                 const key = Object.keys(item)[0];
                 return { ...item[key], nomorDO: key };
            }) || [];
        });
    }
});
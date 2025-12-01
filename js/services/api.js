const apiService = {
    async fetchAllData() {
        try {
            
            const response = await fetch('./data/dataBahanAjar.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        } catch (error) {
            console.error("Error fetching data:", error);
            // default kosong
            return {
                upbjjList: [],
                kategoriList: [],
                pengirimanList: [],
                paket: [],
                stok: [],
                tracking: []
            };
        }
    }
};
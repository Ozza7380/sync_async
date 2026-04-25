//ini termasuk async
function ambilData(callback) {
    setTimeout(() => {
        callback('Data berhasil diambil')
    }, 5000);
}// async, membutuhkan waktu 5 detik agar pesan mencul diconsole, tidak berurutan(dilompati sampai 5 detik atau hasil selesai)
console.log("Proses")//sync, berurutan
ambilData((hasil) => {
    console.log(hasil)
})
console.log("Mohon ditunggu, sedang diproses")//sync
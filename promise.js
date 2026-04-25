//async
function ambilData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data berhasil")
        }, 1000);
    })
}

ambilData().then((hasil) => {// .then() = menerima hasil
    console.log(hasil)
})
//async/await versi modern, terlihat seperti sync tapi async
function ambilData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data berhasil")
        }, 1000);
    })
}

async function main() {
    const hasil = await ambilData();// await tunggu hasil promise
    console.log(hasil)
}

main();
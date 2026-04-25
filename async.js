// mengenal async (setTimeout) setTimeout tidak bloking, tidak harus urut
console.log('Mulai');

setTimeout(() => {
    console.log('Proses selesai')
}, 3000);
console.log("Menunggu...")
console.log("selesai")
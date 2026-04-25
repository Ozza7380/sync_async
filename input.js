//gabung async dengan input
const readline = require('readline');

function tanya(q) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    return new Promise(resolve => {
        rl.question(q, (jawaban) => {
            rl.close();
            resolve(jawaban)
        });
    });
}

async function main() {
    const nama = await tanya('Nama: ')
    console.log("Halo:", nama)
}
main();
//input sekarng async, tidak bisa blocking seperti prompt-sync
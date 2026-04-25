// async
function step1(cb) {// step(ini bisa diisi apa aja)
    setTimeout(() => {
        console.log("Step 1")
        cb();
    }, 500);
}

function step2(callback) {
    setTimeout(() => {
        console.log("Step 2")
        callback()
    }, 500);
}

step1(() => {
    step2(() => {
        console.log("Selesai")
    })
})
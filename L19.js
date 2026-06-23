const prompt = require ("prompt-sync")({sigint: true})

let n = parseInt (prompt ('Input jumlah data : '))

let jumlah = 0

for (let i = 1; i <= n; i++) {
    let nilai = parseFloat (prompt ('Input nilai ke-' + i + ' : '))
    jumlah = jumlah + nilai
}

let rata = jumlah / n

console.log ('Jumlah nilai =', jumlah)
console.log ('"Rata-rata =', rata)
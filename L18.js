const prompt = require ("prompt-sync")({sigint: true})

let n = parseInt (prompt ('Input jumlah perkalian : '))

for (let i = 1; i <= n; i++) {
    let baris = ''

    for (let j = 1; j <= 2; j++) {
        baris += j + ' x ' + i + ' = ' + (j * i) + '   '
    }

    console.log (baris)
}
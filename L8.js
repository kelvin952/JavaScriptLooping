let jumlah = 0
let hasil = ''

for (let i = 2; i <= 10; i += 2) {
    jumlah += i

    if (i < 10) {
        hasil += i + ' + '
    } else {
        hasil += i
    }
}

console.log(hasil + ' = ' + jumlah)
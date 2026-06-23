const prompt = require('prompt-sync')()

let No = Number(prompt("Masukkan jumlah perkalian: "))

let header = ' '
for (let i = 1; i <= No; i++) {
  header += i + ' '
}
console.log(header)

for (let i = 1; i <= No; i++) {
  let baris = i + ' '
  for (let j = 1; j <= No; j++) {
    baris += (i * j) + ' '
  }
  console.log(baris)
}
for (let i = 1; i <= 5; i++) {
    let spasi = ''

    for (let j = 5; j > i; j--) {
        spasi += ' '
    }

    let bintang = ''

    for (let j = 1; j <= i; j++) {
        bintang += '*'
    }

    console.log(spasi + bintang)
}

for (let i = 4; i >= 1; i--) {
    let spasi = ''

    for (let j = 5; j > i; j--) {
        spasi += ' '
    }

    let bintang = ''

    for (let j = 1; j <= i; j++) {
        bintang += '*'
    }

    console.log(spasi + bintang)
}
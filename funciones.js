function genCongruencialLinealMixto(x, a, b, mod, max_n = 0) {
    let x_calc = x;
    n_aleatorios = [];
    max_val = max_n > 0 ? max_n : mod;
    while (!(n_aleatorios.includes(x_calc) || n_aleatorios.length >= max_val)) {
        n_aleatorios.push(x_calc);
        x_calc = ((a * x_calc) + b) % mod;
    }
    n_aleatorios_norm = n_aleatorios.map(n => Number(n) / Number(mod));
    return [n_aleatorios, n_aleatorios_norm];
}

function estadisticoPruebaRacha(n_aleatorios) {
    const N = n_aleatorios.length;
    if (N < 2) {
        throw new Error("La lista de números aleatorios debe tener al menos 2 elementos");
    }
    const rachas = [];
    for (let i = 1; i < N; i++) {
        rachas.push(n_aleatorios[i] > n_aleatorios[i - 1]);
    }

    const n1 = rachas.filter(r => r).length + 1;
    const n2 = rachas.filter(r => !r).length;

    if (n1 + n2 !== N) {
        throw new Error("Error en la cantidad de rachas");
    }

    let b = 0;
    for (let i = 1; i < rachas.length; i++) {
        if (rachas[i] !== rachas[i - 1]) {
            b++;
        }
    }
    const media = ((2 * n1 * n2) / N) + 0.5;
    const varianza = (2 * n1 * n2 * (2 * n1 * n2 - N)) / (N ^ 2 * (N - 1));
    const desviacionEstandar = Math.sqrt(varianza);

    const z = (b - media) / desviacionEstandar;
    return [z, media, varianza, b];
}

function transformadaInversaExponencial(numerosU, lambda) {
    let tiemposLlegada = []
    for (let u of numerosU) {
        if (u == 1) {
            u = 0.999999
        }
        tiemposLlegada.push(-(1 / lambda) * Math.log(1 - u));
    }
    return tiemposLlegada;
}


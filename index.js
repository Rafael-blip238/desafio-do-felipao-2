function calcularRanked(vitorias, derrotas) {
    
    let saldo = 0;
    let i = 0;
while (i < vitorias) {
        saldo++;
        i++;
    }
    while (derrotas > 0) {
        saldo--;
        derrotas--;
    }

    switch (true) {
        case (vitorias < 10):
            nivel = "Ferro";
            break;

        case (vitorias >= 11 && vitorias <= 20):
            nivel = "Bronze";
            break;

        case (vitorias >= 21 && vitorias <= 50):
            nivel = "Prata";
            break;

        case (vitorias >= 51 && vitorias <= 80):
            nivel = "Ouro";
            break;

        case (vitorias >= 81 && vitorias <= 90):
            nivel = "Diamante";
            break;

        case (vitorias >= 91 && vitorias <= 100):
            nivel = "Lendário";
            break;

        Case(vitoria>=1001):
            nivel = "Imortal";
    }

    return { saldo, nivel };
}

let vitorias = 63;

let derrotas = 18; 

const resultado = calcularRanked(vitorias, derrotas);

console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);
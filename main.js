function calcularMedia(bimestre) {
    // Pega as notas do bimestre
    const nota1 = parseFloat(document.getElementById(`nota1_b${bimestre}`).value) || 0;
    const nota2 = parseFloat(document.getElementById(`nota2_b${bimestre}`).value) || 0;

    // Calcula a média do bimestre
    const media = ((nota1 + nota2) / 2).toFixed(1);
    document.getElementById(`media_b${bimestre}`).textContent = media;

    // Atualiza a média final após cada cálculo
    calcularMediaFinal();
}

function calcularMediaFinal() {
    let somaMedias = 0;
    let contador = 0;

    // Percorre os 4 bimestres
    for (let i = 1; i <= 4; i++) {
        const mediaBim = parseFloat(document.getElementById(`media_b${i}`).textContent);
        if (!isNaN(mediaBim)) {
            somaMedias += mediaBim;
            contador++;
        }
    }

    // Calcula média anual
    const mediaFinal = (somaMedias / contador).toFixed(1);
    const resultado = document.getElementById("resultado_final");

    // Mostra o resultado final se todos os bimestres tiverem média
    if (contador === 4) {
        resultado.innerHTML = `<strong>Média Final:</strong> ${mediaFinal} - ${
            mediaFinal >= 6 ? "<span style='color:green'>Aprovado ✅</span>" 
                             : "<span style='color:red'>Reprovado ❌</span>"
        }`;
    }
}

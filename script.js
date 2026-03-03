// ==================================================
// ELEMENTOS
// ==================================================
let mario = document.querySelector('.mario'); // Cebolinha
let cascao = document.querySelector('.cascao'); // Cascão
let cano = document.querySelector('.cano');
let nuvem = document.querySelector('.nuvem');
let telaFim = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar');

console.log('=== PARADA 01 ===');
console.log('Cebolinha:', mario);
console.log('Cascão:', cascao);
console.log('Cano:', cano);
console.log('Nuvem:', nuvem);
console.log('Tela de Fim:', telaFim);
console.log('Botão:', botaoReiniciar);

// ==================================================
// FUNÇÃO PULAR (OS DOIS JUNTOS)
// ==================================================
function pular() {
    mario.classList.add('pular');
    cascao.classList.add('pular');

    setTimeout(() => {
        mario.classList.remove('pular');
        cascao.classList.remove('pular');
    }, 500);
}

document.addEventListener('click', () => {
    console.log('Clique detectado → pular()');
    pular();
});

// ==================================================
// FUNÇÃO REINICIAR
// ==================================================
function reiniciarJogo() {
    console.log('=== REINICIANDO JOGO ===');

    // Esconder tela de fim
    if (telaFim) {
        telaFim.style.visibility = 'hidden';
    }

    // Restaurar cano
    cano.style.animation = 'mexerCano 1.5s infinite linear';
    cano.style.left = '';

    // Restaurar Cebolinha
    mario.src = "./img/monica.gif";
    mario.style.width = '130px';
    mario.style.bottom = '0px';
    mario.style.marginLeft = '0';
    mario.style.animation = '';

    // Restaurar Cascão
    cascao.src = "./img/cebolinha.gif";
    cascao.style.width = '120px';
    cascao.style.bottom = '0px';
    cascao.style.left = '180px';
    cascao.style.animation = '';

    // Reinicia o loop
    loopDoJogo = setInterval(verificarColisao, 10);
}

// Reiniciar com tecla R
document.addEventListener('keydown', (event) => {
    if(event.key === 'r' || event.key === 'R') {
        console.log('Tecla R pressionada → reiniciarJogo()');
        reiniciarJogo();
    }
});

// Reiniciar pelo botão
if(botaoReiniciar) {
    botaoReiniciar.addEventListener('click', () => {
        console.log('Botão reiniciar clicado → reiniciarJogo()');
        reiniciarJogo();
    });
}

// ==================================================
// FUNÇÃO DE VERIFICAÇÃO DE COLISÃO
// ==================================================
function verificarColisao() {
    let posicaoCano = cano.offsetLeft;
    let posicaoMario = +window.getComputedStyle(mario).bottom.replace('px','');
    let posicaoCascao = +window.getComputedStyle(cascao).bottom.replace('px','');

    console.log('Posição Cano:', posicaoCano, 
                'Cebolinha:', posicaoMario,
                'Cascão:', posicaoCascao);

    // Colisão se qualquer um não pular
    if(posicaoCano <= 150 && posicaoCano > 0 && 
       (posicaoMario < 60 || posicaoCascao < 60)) {

        console.log('=== COLISÃO DETECTADA ===');

        clearInterval(loopDoJogo);

        // Para cano
        cano.style.animation = 'none';
        cano.style.left = posicaoCano + 'px';

        // Para Cebolinha
        mario.style.animation = 'none';
        mario.style.bottom = posicaoMario + 'px';
    
        mario.style.width = "50px";
        mario.style.marginLeft = "50px";

        // Para Cascão
        cascao.style.animation = 'none';
        cascao.style.bottom = posicaoCascao + 'px';
        cascao.src = "./img/caido (1) (1).png";
        cascao.style.width = "50px";
       

        // Mostra tela Game Over
        if(telaFim) {
            telaFim.style.visibility = 'visible';
        }

        // Clique para reiniciar
        document.addEventListener('click', reiniciarJogo, { once: true });
    }
}

// ==================================================
// INICIA O LOOP
// ==================================================
let loopDoJogo = setInterval(verificarColisao, 10);
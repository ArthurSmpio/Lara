// ===============================
// CENAS – A CIDADE SUBMERSA
// ===============================

const scenes = {
    "scene1": [
        "Você chega ao antigo observatório abandonado após receber uma carta anônima dizendo que 'o céu precisa de você'. A porta principal está entreaberta, e há uma escada lateral que leva ao telhado.",
        "Entrar pela porta",
        "Subir pela escada lateral",
        "img/obs1.png"
    ],

    "scene2": [
        "Ao entrar, você encontra um salão cheio de máquinas antigas e papéis espalhados. Um painel emite uma luz fraca.",
        "Examinar o painel",
        "Vasculhar os papéis",
        "img/obs2.png"
    ],

    "scene3": [
        "A escada range até o topo. No telhado, um telescópio enorme aponta para o céu, mas parece levemente desalinhado.",
        "Olhar pelo telescópio",
        "Ajustar o telescópio",
        "img/obs3.png"
    ],

    "scene4": [
        "O painel mostra dados estranhos: coordenadas mudando sozinhas. Ele vibra levemente.",
        "Tocar no painel",
        "Desligar o painel",
        "img/obs4.png"
    ],

    "scene5": [
        "Os papéis falam sobre uma 'anomalia luminosa' registrada há décadas. Há um mapa estelar marcado.",
        "Seguir o mapa",
        "Guardar o mapa",
        "img/obs5.png"
    ],

    "scene6": [
        "Ao olhar pelo telescópio, você vê uma luz pulsante no céu. Ela parece reagir ao seu movimento.",
        "Tentar fazer sinais com a mão",
        "Ajustar o foco",
        "img/obs6.png"
    ],

    "scene7": [
        "Ao ajustar o telescópio, ele trava e começa a emitir um leve zumbido, como se estivesse despertando.",
        "Olhar imediatamente",
        "Desligar o telescópio",
        "img/obs7.png"
    ],

    "scene8": [
        "Quando você toca o painel, uma projeção holográfica aparece mostrando uma constelação desconhecida.",
        "Registrar o holograma",
        "Tentar tocar a projeção",
        "img/obs8.png"
    ],

    "scene9": [
        "Ao desligar o painel, a luz se apaga e um clique mecânico ecoa pela sala.",
        "Procurar a origem do clique",
        "Ligar o painel novamente",
        "img/obs9.png"
    ],

    "scene10": [
        "Você segue o mapa e chega a uma porta trancada com símbolos astrais.",
        "Tocar os símbolos",
        "Voltar ao salão",
        "img/obs10.png"
    ],

    "scene11": [
        "Você guarda o mapa, mas ao erguer os olhos percebe uma sombra passando rápido no segundo andar.",
        "Subir as escadas",
        "Ignorar",
        "img/obs11.png"
    ],

    "final1": [
        "A luz no céu replica exatamente seu movimento e, de repente, projeta um feixe sobre você. Seu corpo se torna leve. Você desaparece — tornando-se a primeira comunicação registrada com a anomalia.",
        "",
        "",
        "img/obs_final1.png"
    ],

    "final2": [
        "O foco revela que a luz no céu não é uma estrela, mas um enorme objeto metálico em movimento. Ele desaparece em segundos. Você registra tudo e se torna o único testemunho do evento.",
        "",
        "",
        "img/obs_final2.png"
    ],

    "final3": [
        "O telescópio libera um pulso que varre o céu e todas as estrelas mudam de posição por um instante. O mundo jamais será o mesmo — e você foi a testemunha do realinhamento cósmico.",
        "",
        "",
        "img/obs_final3.png"
    ],

    "final4": [
        "Ao tocar a projeção holográfica, ela envolve sua mão e puxa você para dentro de um vazio estrelado. Você se torna parte do mapa que tentava decifrar.",
        "",
        "",
        "img/obs_final4.png"
    ],

    "final5": [
        "O clique mecânico ativou uma pequena caixa secreta no chão. Dentro dela, um cristal que começa a brilhar. Você o pega e o observatório inteiro ganha vida. Seu destino agora está ligado à máquina.",
        "",
        "",
        "img/obs_final5.png"
    ],

    "final6": [
        "Você pressiona os símbolos, que começam a girar. A porta se abre revelando uma sala completamente intacta, preservada no tempo, contendo o verdadeiro arquivo perdido do observatório.",
        "",
        "",
        "img/obs_final6.png"
    ],

    "final7": [
        "Ao rasgar o mapa, um vento forte sopra dentro do observatório, mesmo sem janelas abertas. A luz se apaga. A anomalia desaparece — talvez para sempre.",
        "",
        "",
        "img/obs_final7.png"
    ]
};



// ===============================
// MAPA DE TRANSIÇÕES
// ===============================

const transitions = {
    // scene1
    "scene1:Entrar pela porta": "scene2",
    "scene1:Subir pela escada lateral": "scene3",

    // scene2
    "scene2:Examinar o painel": "scene4",
    "scene2:Vasculhar os papéis": "scene5",

    // scene3
    "scene3:Olhar pelo telescópio": "scene6",
    "scene3:Ajustar o telescópio": "scene7",

    // scene4
    "scene4:Tocar no painel": "scene8",
    "scene4:Desligar o painel": "scene9",

    // scene5
    "scene5:Seguir o mapa": "scene10",
    "scene5:Guardar o mapa": "scene11",

    // scene6
    "scene6:Tentar fazer sinais com a mão": "final1",
    "scene6:Ajustar o foco": "final2",

    // scene7
    "scene7:Olhar imediatamente": "final3",
    "scene7:Desligar o telescópio": "scene2",

    // scene8
    "scene8:Registrar o holograma": "final5",
    "scene8:Tentar tocar a projeção": "final4",

    // scene9
    "scene9:Procurar a origem do clique": "final5",
    "scene9:Ligar o painel novamente": "scene4",

    // scene10
    "scene10:Tocar os símbolos": "final6",
    "scene10:Voltar ao salão": "scene2",

    // scene11
    "scene11:Subir as escadas": "final7",
    "scene11:Ignorar": "scene2"
};

// ===============================
// SISTEMA DE PROGRESSÃO (compatível com sua estrutura)
// ===============================

let currentScene = "scene1";

function loadScene(key) {
    const scene = scenes[key];
    if (!scene) return;

    document.getElementById("text").textContent = scene[0];
    document.getElementById("btn1").textContent = scene[1];
    document.getElementById("btn2").textContent = scene[2];
    document.getElementById("img").src = scene[3];

    currentScene = key;

    // Se for final, desabilita/oculta botões
    if (scene[1] === "" && scene[2] === "") {
        document.getElementById("btn1").style.display = "none";
        document.getElementById("btn2").style.display = "none";
    } else {
        document.getElementById("btn1").style.display = "inline-block";
        document.getElementById("btn2").style.display = "inline-block";
    }
}

function step(buttonNumber) {
    const scene = scenes[currentScene];
    if (!scene) return;

    const choice = buttonNumber === 1 ? scene[1] : scene[2];
    const key = `${currentScene}:${choice}`;
    const nextKey = transitions[key];

    if (nextKey) loadScene(nextKey);
}


// ===============================
// INÍCIO
// ===============================
window.onload = () => {
    loadScene("scene1");

    document.getElementById("btn1").onclick = () => step(1);
    document.getElementById("btn2").onclick = () => step(2);
};

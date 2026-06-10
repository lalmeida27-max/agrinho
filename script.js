// Dados das sementes (Preço por quilo e link da imagem)
// Valores médios estimados de recomendação de quilos por hectare
const dadosSementes = {
    soja: {
        precoKg: 9.50,
        kgPorHectare: 60,
        imagem: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"
    },
    milho: {
        precoKg: 15.00,
        kgPorHectare: 20,
        imagem: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400"
    },
    trigo: {
        precoKg: 6.00,
        kgPorHectare: 140,
        imagem: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80" // Substituído por trigo na prática
    }
};

// Mapeando os elementos do HTML que vamos interagir
const seletorSemente = document.getElementById('semente');
const campoArea = document.getElementById('area');
const botaoCalcular = document.getElementById('btnCalcular');
const textoPreco = document.getElementById('texto-preco');
const fotoSemente = document.getElementById('foto-semente');

// Função que faz o cálculo e atualiza a tela
function calcularCusto() {
    const sementeEscolhida = seletorSemente.value;
    const areaDigitada = parseFloat(campoArea.value);

    // Validação caso o usuário digite zero ou número negativo
    if (isNaN(areaDigitada) || areaDigitada <= 0) {
        alert("Por favor, digite uma área válida maior que zero.");
        return;
    }

    // Buscando as informações da semente selecionada no nosso objeto
    const info = dadosSementes[sementeEscolhida];

    // Conta: Área (ha) * Quantidade de kg por ha * Preço do kg
    const custoTotal = areaDigitada * info.kgPorHectare * info.precoKg;

    // 1. Atualiza o texto do preço formatado em Real (R$)
    textoPreco.textContent = `Preço estimado: ${custoTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`;

    // 2. Atualiza a imagem correspondente à semente
    fotoSemente.src = info.imagem;
    fotoSemente.alt = `Semente de ${sementeEscolhida}`;
}

// Configura o botão para disparar a função quando for clicado
botaoCalcular.addEventListener('click', calcularCusto);

// Executa uma vez ao carregar a página para já iniciar com um valor inicial
calcularCusto();
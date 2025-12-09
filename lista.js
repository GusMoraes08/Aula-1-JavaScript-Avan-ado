/**
 * 1. Escolha valores para a sua lista de dez primeiros
 */
const dezValores = [
    "Primeiro Item (Ímpar)",
    "Segundo Item (Par)",
    "Terceiro Item (Ímpar)",
    "Quarto Item (Par)",
    "Quinto Item (Ímpar)",
    "Sexto Item (Par)",
    "Sétimo Item (Ímpar)",
    "Oitavo Item (Par)",
    "Nono Item (Ímpar)",
    "Décimo Item (Par)"
];

// Obtém a referência do elemento <ol> pelo seu ID
const listaElemento = document.getElementById('minhaLista');

if (listaElemento) {
    // Itera sobre a array de valores
    dezValores.forEach((valor, indice) => {
        // Cria um novo elemento <li>
        const novoItem = document.createElement('li');
        
        // Define o conteúdo de texto do item
        novoItem.textContent = valor;

        /**
         * 2. Modifique a cor de fundo dos itens de forma alternada
         *
         * Usamos o índice da array:
         * - Se o índice for PAR (0, 2, 4...), o item receberá a classe 'par'.
         * - Se o índice for ÍMPAR (1, 3, 5...), o item receberá a classe 'impar'.
         */
        
        // O operador módulo (%) retorna o resto da divisão. 
        // Se o resto da divisão por 2 for 0, o número é par.
        if (indice % 2 === 0) {
            // Índices pares: 0, 2, 4, 6, 8 (que são os itens 1º, 3º, 5º, 7º, 9º)
            novoItem.classList.add('impar'); 
        } else {
            // Índices ímpares: 1, 3, 5, 7, 9 (que são os itens 2º, 4º, 6º, 8º, 10º)
            novoItem.classList.add('par'); 
        }

        // Adiciona o novo item <li> ao elemento <ol>
        listaElemento.appendChild(novoItem);
    });
} else {
    console.error("Erro: Elemento com ID 'minhaLista' não encontrado.");
}
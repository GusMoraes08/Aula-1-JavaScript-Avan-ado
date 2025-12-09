// 1. Dados dos alunos (Nome, Nota 1, Nota 2)
const dadosAlunos = [
    { nome: "Ana Carvalho", n1: 8.5, n2: 7.5 },
    { nome: "Bruno Silva", n1: 5.0, n2: 4.5 },
    { nome: "Carlos Rocha", n1: 9.0, n2: 9.5 },
    { nome: "Maria Santos", n1: 6.5, n2: 6.5 },
    { nome: "Eduardo Rocha", n1: 7.0, n2: 6.9 },
    { nome: "Fabio Melo", n1: 5.8, n2: 6.0 },
];
const container = document.getElementById('tabelaContainer');
if (container) {
    // Cria o elemento <table>
    const tabela = document.createElement('table');
    
    // 2. Cria o cabeçalho (<thead>) da tabela
    const thead = tabela.createTHead();
    const linhaCabecalho = thead.insertRow();
    
    ['Aluno', 'Nota 1', 'Nota 2', 'Média'].forEach(texto => {
        const th = document.createElement('th');
        th.textContent = texto;
        linhaCabecalho.appendChild(th);
    });

    // 3. Cria o corpo (<tbody>) da tabela
    const tbody = tabela.createTBody();

    dadosAlunos.forEach(aluno => {
        // Calcula a média das duas notas
        const media = (aluno.n1 + aluno.n2) / 2;
        
        // Insere uma nova linha (<tr>)
        const linha = tbody.insertRow();
        
        // Formata a média para ter apenas uma casa decimal
        const mediaFormatada = media.toFixed(1);

        // Array com os dados que irão em cada célula (<td>)
        const dadosLinha = [
            aluno.nome,
            aluno.n1.toFixed(1),
            aluno.n2.toFixed(1),
            mediaFormatada
        ];
        // Preenche as células
        dadosLinha.forEach(dado => {
            const celula = linha.insertCell();
            celula.textContent = dado;
        });
        // 4. Aplica a cor de fundo da linha com base na média
        if (media >= 7) {
            // Média >= 7: Cor de fundo verde
            linha.classList.add('aprovado'); 
        } else if (media >= 6 && media < 7) {
            // Média entre 6 e 6.9: Cor de fundo amarela (Recuperação)
            linha.classList.add('recuperacao');
        } else {
            // Média < 6: Cor de fundo vermelha
            linha.classList.add('reprovado');
        }
    });
    // Adiciona a tabela completa ao container no HTML
    container.appendChild(tabela);
} else {
    console.error("Elemento com ID 'tabelaContainer' não encontrado.");
}
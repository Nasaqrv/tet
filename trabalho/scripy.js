const containerPai = document.getElementById('content');

const produtos = [
    { nome: 'Bone', descricao: 'bone de hora de aventura.', preco: 'R$ 49,90', imagem: './img/images (3).jpg', largura: 250 },
    { nome: 'maço', descricao: 'maço de cigarro.', preco: 'R$ 49,90', imagem: './img/cringe.jpg', largura: 210 },
    { nome: 'Caneca Básica', descricao: 'Caneca confortável, ideal para o dia a dia.', preco: 'R$ 49,90', imagem: './img/six seven.jpg', largura: 250 }
];

produtos.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <article>
            <img src="${item.imagem}" alt="${item.nome}" width="${item.largura}">
            <h3 class="letra">${item.nome}</h3>
            <p class="letra">${item.descricao}</p>
            <p><strong>Preço: ${item.preco}</strong></p>
            <a href="./login/login.html" class="compra">compra</a>
        </article>
    `);
});

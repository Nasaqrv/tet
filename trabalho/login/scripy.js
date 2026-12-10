const formulario = document.querySelector('form');

const validarLogin = () => {
    // pego os dados dos inputs
    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('senha').value;

    // 1. recupera a lista do localStorage (e garante que seja um array)
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];

    // 2. procura um usuário com o mesmo e-mail e senha
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    // 3. se encontrar, redireciona; se não, mostra um alert
    if (usuarioEncontrado) {
        console.log('Login realizado com sucesso! Bem-vindo, ' + usuarioEncontrado.nome);
        window.location.href = '../index.html';
    } else {
        alert('E-mail ou senha incorretos.');
    }
};

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // impede o formulário de mudar de página sozinho
    validarLogin();
});

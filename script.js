
// 1° preciso carregar a pagina ja perguntando se tenho alguma coisa salva na memoria do navegado!
// e se tiver quero que execute uma parada!
document.addEventListener("DOMContentLoaded", () => {
    // verifica quais dados estão salvos
    const nomeSalvo = localStorage.getItem("nome_usuario");
    const cepSalvo = localStorage.getItem("cep_usuario");
    const ruaSalvo = localStorage.getItem("rua_usuario");
    const bairroSalvo = localStorage.getItem("bairro_usuario");
    const cidadeSalvo = localStorage.getItem("cidade_usuario");
    const estadoSalvo = localStorage.getItem("estado_usuario");

    //se tive algum dado salvo eu quero que coloque no seu lugar 
    if (nomeSalvo) document.getElementById("nome").value = nomeSalvo
    if (cepSalvo) document.getElementById("cep").value = cepSalvo
    if (ruaSalvo) document.getElementById("rua").value = ruaSalvo
    if (bairroSalvo) document.getElementById("bairro").value = bairroSalvo
    if (cidadeSalvo) document.getElementById("cidade").value = cidadeSalvo
    if (estadoSalvo) document.getElementById("estado").value = estadoSalvo

})

// quero que salve meu nome
document.getElementById("nome").addEventListener("input", (nome) => {
    const nomeDoUsuario = nome.target.value;

    localStorage.setItem("nome_usuario", nomeDoUsuario);

})


//2° logica de completar endereço

document.getElementById("cep").addEventListener("blur", (evento) => {
    //1.1 preciso armazenar quem disparou o alerta
    const element = evento.target;

    //1.2 preciso armazenar o que foi digitado no campo CEP
    const cepDigitado = element.value;

    //1.3 preciso VALIDAR o cep pra caso o usuario tenha digitado errado os 8 numeros do cep.
    if (!(cepDigitado.length === 8)) {
        alert("Cep invalido")
        limpaCampo();
        return;
    }

    //2 preciso chamar minha api de cep la no via cep
    fetch(`https://viacep.com.br/ws/${cepDigitado}/json/`)
        .then(response => response.json()) //preciso converter oque eu recebi do via cep em um objeto .json pro js ler.
        .then(data => { //vou fazer o processamento desses dados

            //2.1 preciso verificar se nao tem erro
            if (!data.erro) {

                //2.2 se nao tuver erro, quero que preencha os campos.
                document.getElementById("rua").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.estado;

                //2.3 quero que esses dados fiquem salvos no meu localStorage.
                localStorage.setItem("cep_usuario", data.cep);
                localStorage.setItem("rua_usuario", data.logradouro);
                localStorage.setItem("bairro_usuario", data.bairro);
                localStorage.setItem("cidade_usuario", data.cidade);
                localStorage.setItem("estado_usuario", data.estado);


            } else {
                alert("Ops! nao chamos seu cep... Verifique novamente")
                limpaCampo();
            }
        })

        .catch(error => console.error("Erro ao buscar o CEP", error));

})


// quero que meus campos fiquem limpos
function limpaCampo() {
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";


}

// quero mudar a cor de findo
const botaoTema = document.getElementById("toggle-theme");

botaoTema.addEventListener("click", () => {

    const temaAtual = localStorage.getItem("tema");

    const novoTema = temaAtual === "light"? "light": "dark";

    document.body.classList.toggle(novoTema);
    botaoTema.textContent = novoTema ==="dark"? "🔆 Modo Claro" : "🌙 Modo Escuro";
   



})
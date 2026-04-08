document.getElementById("form-boletim").addEventListener("submit", function(event) {
    event.preventDefault();
    processarBoletim();
});
 
function processarBoletim() {
   
    if (!validarNome()) return;
 
   
    const media = calculoMedia();
   
   
    if (media !== null) {
        exibirResultado(media);
    }
}
 
function validarNome() {
    const nome = document.getElementById("nome").value;
    const regexLetras = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
 
    if (nome.length < 5 || nome.length > 30) {
        alert("O nome deve ter entre 5 e 30 caracteres.");
        return false;
    }
 
    if (!regexLetras.test(nome)) {
        alert("O nome deve conter apenas letras.");
        return false;
    }
    return true;
}
 
function calculoMedia() {
    const n1 = parseFloat(document.getElementById("nota1").value);
    const n2 = parseFloat(document.getElementById("nota2").value);
    const n3 = parseFloat(document.getElementById("nota3").value);
 
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Preencha todas as notas corretamente.");
        return null;
    }
 
    return (n1 + n2 + n3) / 3;
}
 
function exibirResultado(media) {
    const nome = document.getElementById("nome").value;
    let status = "";
    let cor = "";
 
   
    if (media < 5) {
        status = "Reprovado";
        cor = "red";
    } else if (media >= 5 && media < 7) {
        status = "Recuperação";
        cor = "orange";
    } else {
        status = "Aprovado";
        cor = "green";
    }
 
    document.getElementById("res-nome").innerText = nome;
    document.getElementById("res-media").innerText = media.toFixed(1);
    document.getElementById("res-status").innerText = status;
    document.getElementById("res-status").style.color = cor;
 
    document.getElementById("resultado").classList.remove("hidden");
}
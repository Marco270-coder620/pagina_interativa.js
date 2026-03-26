let count = 0;
const contador = document.getElementById("contador");

document.getElementById("incrementar").onclick = () => {
    count++;
    contador.textContent = count;
};

document.getElementById("decrementar").onclick = () => {
    if (count > 0) {
        count--;
        contador.textContent = count;
    } else {
        alert("O contador já está em zero!");
    }
};

const input = document.getElementById("texto");
const paragrafos = document.getElementById("paragrafos");

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const p = document.createElement("p");
        p.textContent = input.value;
        paragrafos.appendChild(p);
        input.value = "";
        atualizarContador();
    }
});

const charCount = document.getElementById("charCount");

function atualizarContador() {
    let texto = input.value.replace(/\s/g, "");
    charCount.textContent = texto.length + " caracteres";
}

input.addEventListener("input", atualizarContador);

document.getElementById("addLista").onclick = () => {
    const tipo = document.getElementById("tipoLista").value;
    const lista = document.createElement(tipo);

    for (let i = 1; i <= 3; i++) {
        const li = document.createElement("li");
        li.textContent = "Item " + i;
        lista.appendChild(li);
    }

    document.getElementById("listas").appendChild(lista);
};

document.getElementById("resetar").onclick = () => {
    count = 0;
    contador.textContent = 0;

    paragrafos.innerHTML = "";
    document.getElementById("listas").innerHTML = "";

    input.value = "";
    charCount.textContent = "0 caracteres";
};
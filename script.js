const MASTER = "threx160@gmail.com";

let user = "";
let admins = JSON.parse(localStorage.getItem("admins")) || [MASTER];
let forms = JSON.parse(localStorage.getItem("forms")) || [];

/* LOGIN */
function login(){
    user = document.getElementById("email").value;

    if(!user){
        alert("Digite seu email!");
        return;
    }

    document.getElementById("loginBox").style.display = "none";
    document.getElementById("app").style.display = "block";

    document.getElementById("userInfo").innerText = user;

    render();
}

/* CHECAR ADMIN */
function isAdmin(){
    return admins.includes(user);
}

/* ENVIAR FORMULÁRIO */
function enviar(){

    const idade = document.getElementById("idade").value;

    if(idade < 12){
        alert("IDADE MÍNIMA 12 ANOS!");
        return;
    }

    const form = {
        nick: document.getElementById("nick").value,
        discord: document.getElementById("discord").value,
        idade: idade,
        cargo: document.getElementById("cargo").value,
        motivo: document.getElementById("motivo").value,
        status: "PENDENTE",
        owner: user
    };

    forms.push(form);
    localStorage.setItem("forms", JSON.stringify(forms));

    alert("Formulário enviado!");

    document.getElementById("nick").value = "";
    document.getElementById("discord").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("motivo").value = "";

    render();
}

/* ACEITAR */
function aceitar(i){
    forms[i].status = "ACEITO";
    localStorage.setItem("forms", JSON.stringify(forms));
    render();
}

/* RECUSAR */
function recusar(i){
    forms[i].status = "RECUSADO";
    localStorage.setItem("forms", JSON.stringify(forms));
    render();
}

/* ADICIONAR ADMIN */
function addAdmin(){

    if(!isAdmin()){
        alert("SEM PERMISSÃO!");
        return;
    }

    const novo = document.getElementById("novoAdmin").value;

    if(novo && !admins.includes(novo)){
        admins.push(novo);
        localStorage.setItem("admins", JSON.stringify(admins));
        alert("Admin adicionado!");
    }
}

/* RENDER COMPLETO */
function render(){

    const painel = document.getElementById("painel");
    painel.innerHTML = "";

    // ADMIN VIEW
    if(isAdmin()){

        if(forms.length === 0){
            painel.innerHTML = "<h3>CORREIO 0 (nenhum formulário)</h3>";
            return;
        }

        forms.forEach((f, i) => {

            painel.innerHTML += `
            <div class="card">
                <h3>CORREIO ${i + 1}</h3>

                <p><b>Nick:</b> ${f.nick}</p>
                <p><b>Discord:</b> ${f.discord}</p>
                <p><b>Idade:</b> ${f.idade}</p>
                <p><b>Cargo:</b> ${f.cargo}</p>
                <p><b>Motivo:</b> ${f.motivo}</p>

                <p><b>Status:</b> ${f.status}</p>

                <button onclick="aceitar(${i})">ACEITAR</button>
                <button onclick="recusar(${i})">RECUSAR</button>
            </div>
            `;
        });
    }

    // USER VIEW
    else {

        const myForms = forms.filter(f => f.owner === user);

        if(myForms.length === 0){
            painel.innerHTML = "<h3>Nenhum formulário enviado</h3>";
            return;
        }

        myForms.forEach((f) => {

            painel.innerHTML += `
            <div class="card">
                <h3>SEU RESULTADO</h3>
                <p><b>Nick:</b> ${f.nick}</p>
                <p><b>Status:</b> ${f.status}</p>
            </div>
            `;
        });
    }
}
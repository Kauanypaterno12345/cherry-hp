document.addEventListener('DOMContentLoaded', function () {

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            window.location.href = 'dashboard/index.html';
        });
    }

    // -----------------------------
    // MENU LATERAL
    // -----------------------------
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            window.location.href = '../index.html';
        });
    }

    // -----------------------------
    // FORMULÁRIOS DE CADASTRO
    // -----------------------------
    const registerForms = document.querySelectorAll('.register-form');
    registerForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (form.id === 'medico-form') {
                salvarMedico();
                alert('Médico cadastrado!');
                window.location.href = '../dashboard/medicos.html';
                return;
            }

            if (form.id === 'paciente-form') {
                alert('Paciente cadastrado!');
                window.location.href = '../dashboard/pacientes.html';
                return;
            }
        });
    });

    // -----------------------------
    // SE A PÁGINA FOR "MÉDICOS"
    // -----------------------------
    if (window.location.pathname.includes("medicos.html")) {
        carregarTabelaMedicos();
    }
});

// ======================================================
// BANCO DE DADOS FAKE (LOCALSTORAGE)
// ======================================================

function obterMedicos() {
    return JSON.parse(localStorage.getItem("medicos")) || [];
}

function salvarListaMedicos(lista) {
    localStorage.setItem("medicos", JSON.stringify(lista));
}

function salvarMedico() {
    let lista = obterMedicos();

    const crm = document.getElementById("crm").value;
    const nome = document.getElementById("nome").value;
    const esp = document.getElementById("especialidade").value;
    const tel = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;

    lista.push({
        crm: crm,
        nome: nome,
        esp: esp,
        tel: tel,
        email: email,
        ativo: true
    });

    salvarListaMedicos(lista);
}

function carregarTabelaMedicos() {
    const tabela = document.querySelector("table tbody");
    if (!tabela) return;

    const lista = obterMedicos();
    tabela.innerHTML = "";

    lista.forEach((m, i) => {
        tabela.innerHTML += `
            <tr>
                <td>${m.crm}</td>
                <td>${m.nome}</td>
                <td>${m.esp}</td>
                <td>${m.tel}</td>
                <td>${m.email}</td>
                <td>
                    <span class="status-badge ${m.ativo ? "active" : "inactive"}">
                        ${m.ativo ? "Ativo" : "Inativo"}
                    </span>
                </td>
                <td>
                    <button class="btn btn-primary" onclick="editarMedico(${i})">Editar</button>
                    <button class="btn btn-danger" onclick="toggleStatus(${i})">
                        ${m.ativo ? "Desativar" : "Reativar"}
                    </button>
                </td>
            </tr>
        `;
    });
}

function editarMedico(indice) {
    alert("Função de editar ainda não implementada, Kau 😎");
}

function toggleStatus(indice) {
    let lista = obterMedicos();
    lista[indice].ativo = !lista[indice].ativo;
    salvarListaMedicos(lista);
    carregarTabelaMedicos();
}

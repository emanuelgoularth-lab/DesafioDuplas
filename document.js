document.addEventListener('DOMContentLoaded', () => {

  const form = document.querySelector('form');
  const inputNome = document.getElementById('nome');
  const inputNascimento = document.getElementById('datanasc');
  const inputCpf = document.getElementById('cpf');
  const selectSexo = document.getElementById('sexo');
  const inputEmail = document.getElementById('email');
  const inputTelefone = document.getElementById('telefone');
  const checkboxTermos = document.getElementById('declaro');

  if (!form) return;

  form.setAttribute('novalidate', true);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    limparErros();

    let formularioValido = true;

    if (inputNome && inputNome.value.trim().split(' ').length < 2) {
      mostrarErro(inputNome, 'Digite seu nome completo (nome e sobrenome).');
      formularioValido = false;
    }

    if (inputNascimento && !validarIdade(inputNascimento.value, 16)) {
      mostrarErro(inputNascimento, 'Data inválida ou idade mínima de 16 anos não atingida.');
      formularioValido = false;
    }

    if (inputCpf && !validarCPF(inputCpf.value)) {
      mostrarErro(inputCpf, 'CPF inválido. Verifique os números digitados.');
      formularioValido = false;
    }

    if (selectSexo && selectSexo.value === '') {
      mostrarErro(selectSexo, 'Por favor, selecione uma opção.');
      formularioValido = false;
    }

    if (inputEmail && !validarEmail(inputEmail.value)) {
      mostrarErro(inputEmail, 'Digite um endereço de e-mail válido.');
      formularioValido = false;
    }

    if (inputTelefone && !validarTelefone(inputTelefone.value)) {
      mostrarErro(inputTelefone, 'Digite um telefone válido com DDD (ex: (98) 98888-7777).');
      formularioValido = false;
    }

    if (checkboxTermos && !checkboxTermos.checked) {
      mostrarErro(checkboxTermos, 'Você precisa aceitar os Termos e Condições para continuar.');
      formularioValido = false;
    }

    if (formularioValido) {
      alert('Inscrição no Programa Trilhas validada com sucesso!');
    }
  });
});

function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i)) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;

  return true;
}

function validarIdade(dataString, idadeMinima = 16) {
  if (!dataString) return false;

  const hoje = new Date();
  const nascimento = new Date(dataString + 'T00:00:00');

  if (isNaN(nascimento.getTime()) || nascimento > hoje) return false;

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();

  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }

  return idade >= idadeMinima;
}

function validarEmail(email) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regexEmail.test(email.trim());
}

function validarTelefone(telefone) {
  const apenasNumeros = telefone.replace(/\D/g, '');
  const regexCelular = /^[1-9]{2}9\d{8}$/;
  return regexCelular.test(apenasNumeros);
}

function mostrarErro(elemento, mensagem) {
  const spanErro = document.createElement('span');
  spanErro.className = 'mensagem-erro';
  spanErro.textContent = mensagem;
  spanErro.style.color = '#d93025';
  spanErro.style.fontSize = '13px';
  spanErro.style.display = 'block';
  spanErro.style.marginTop = '4px';

  elemento.style.borderColor = '#d93025';

  if (elemento.type === 'checkbox') {
    elemento.parentElement.appendChild(spanErro);
  } else {
    elemento.insertAdjacentElement('afterend', spanErro);
  }
}

function limparErros() {
  document.querySelectorAll('.mensagem-erro').forEach((el) => el.remove());
  document.querySelectorAll('input, select').forEach((el) => {
    el.style.borderColor = '';
  });
}

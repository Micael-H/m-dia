function validarNota(id, errId) {
  const input = document.getElementById(id);
  const err = document.getElementById(errId);
  const val = input.value.trim();

  input.classList.remove('invalid');
  err.textContent = '';

  if (val === '') {
    input.classList.add('invalid');
    err.textContent = 'Campo obrigatório.';
    return null;
  }

  const num = parseFloat(val);

  if (isNaN(num)) {
    input.classList.add('invalid');
    err.textContent = 'Insira um valor numérico.';
    return null;
  }

  if (num < 0 || num > 10) {
    input.classList.add('invalid');
    err.textContent = 'A nota deve ser entre 0 e 10.';
    return null;
  }

  return num;
}

function calcular() {
  const n1 = validarNota('nota1', 'err1');
  const n2 = validarNota('nota2', 'err2');
  const n3 = validarNota('nota3', 'err3');

  const result = document.getElementById('result');

  if (n1 === null || n2 === null || n3 === null) {
    result.style.display = 'none';
    return;
  }

  const media = (n1 + n2 + n3) / 3;

  let texto, classe;

  if (media >= 7) {
    texto = '✅ Aprovado';
    classe = 'status-aprovado';
  } else if (media >= 5) {
    texto = '⚠️ Recuperação';
    classe = 'status-recuperacao';
  } else {
    texto = '❌ Reprovado';
    classe = 'status-reprovado';
  }

  document.getElementById('r-media').textContent = media.toFixed(2);

  const status = document.getElementById('r-status');
  status.textContent = texto;
  status.className = 'result-status ' + classe;

  result.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  atualizarAno();
  configurarCtaSaibaMais();
  configurarConsultaCep();
  configurarFormularioContato();
});

// Preenche o ano atual no rodapé.
function atualizarAno() {
  const anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();
}

// Botão "Saiba mais".
function configurarCtaSaibaMais() {
  const botao = document.getElementById('cta-saiba-mais');
  if (!botao) return;

  botao.addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
  });
}

// Consulta de CEP usando a API pública ViaCEP.
function configurarConsultaCep() {
  const form = document.getElementById('form-cep');
  if (!form) return;

  const input = document.getElementById('cep');
  const erroEl = document.getElementById('cep-erro');
  const resultadoEl = document.getElementById('cep-resultado');

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    esconder(erroEl);
    esconder(resultadoEl);

    const cep = input.value.replace(/\D/g, '');

    if (cep.length !== 8) {
      mostrarErro(erroEl, 'Digite um CEP válido com 8 números.');
      return;
    }

    const botaoSubmit = form.querySelector('button[type="submit"]');
    const textoOriginal = botaoSubmit.textContent;
    botaoSubmit.textContent = 'Consultando...';
    botaoSubmit.disabled = true;

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!resposta.ok) {
        throw new Error('Falha na consulta ao serviço de CEP.');
      }

      const dados = await resposta.json();

      if (dados.erro) {
        mostrarErro(erroEl, 'CEP não encontrado. Confira o número e tente de novo.');
        return;
      }

      exibirResultadoCep(dados);
    } catch (erro) {
      mostrarErro(erroEl, 'Não foi possível consultar o CEP agora. Tente novamente em instantes.');
    } finally {
      botaoSubmit.textContent = textoOriginal;
      botaoSubmit.disabled = false;
    }
  });

  // Máscara para o CEP
  input.addEventListener('input', () => {
    let valor = input.value.replace(/\D/g, '').slice(0, 8);
    if (valor.length > 5) {
      valor = `${valor.slice(0, 5)}-${valor.slice(5)}`;
    }
    input.value = valor;
  });
}

function exibirResultadoCep(dados) {
  document.getElementById('res-logradouro').textContent =
    dados.logradouro || 'Endereço não informado para este CEP';
  document.getElementById('res-bairro').textContent = dados.bairro || '';
  document.getElementById('res-cidade').textContent = dados.localidade;
  document.getElementById('res-uf').textContent = dados.uf;
  document.getElementById('res-prazo').textContent =
    `Prazo estimado de entrega: ${estimarPrazoEntrega(dados.uf)}`;

  mostrar(document.getElementById('cep-resultado'));
}

// Estimativa de prazo por região.
function estimarPrazoEntrega(uf) {
  const regioesNorte = ['PA', 'AM', 'AP', 'RR', 'RO', 'AC', 'TO'];
  const regioesNordeste = ['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA'];

  if (regioesNorte.includes(uf)) return '2 a 4 dias úteis';
  if (regioesNordeste.includes(uf)) return '4 a 6 dias úteis';
  return '5 a 8 dias úteis';
}

// Formulário de contato
function configurarFormularioContato() {
  const form = document.getElementById('form-contato');
  if (!form) return;

  const sucessoEl = document.getElementById('contato-sucesso');

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const nome = document.getElementById('nome').value.trim();

    sucessoEl.textContent = `Obrigado, ${nome}! Recebemos sua mensagem e responderemos em até 2 dias úteis.`;
    mostrar(sucessoEl);
    form.reset();
  });
}

function mostrar(elemento) {
  elemento.hidden = false;
}

function esconder(elemento) {
  elemento.hidden = true;
}

function mostrarErro(elemento, mensagem) {
  elemento.textContent = mensagem;
  mostrar(elemento);
}

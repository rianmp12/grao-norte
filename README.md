# Grão Norte — Landing Page de Produto

Landing page de um produto fictício: assinatura de café especial de
origem única, torrado sob encomenda. Projeto feito com **HTML, CSS e
JavaScript puro**, sem frameworks ou build tools — basta abrir o
`index.html` no navegador.

## Estrutura do projeto

```
grao-norte/
├── index.html          # Estrutura da página (todas as seções)
├── css/
│   └── style.css       # Paleta, tipografia e layout
├── js/
│   └── script.js       # Interações: CTA, ViaCEP, formulário de contato
└── README.md
```

## Conteúdo da página

- **Cabeçalho** com o nome do projeto e navegação.
- **Hero** com slogan e botão de CTA ("Saiba mais" → rola até a seção Sobre).
- **Sobre** o produto, com números de destaque.
- **Planos** de assinatura (cards de produto).
- **Consulta de entrega**, usando a API pública [ViaCEP](https://viacep.com.br/)
  para buscar cidade/UF a partir do CEP digitado e estimar um prazo de entrega.
- **Contato**, com formulário simples (nome, e-mail, mensagem) que exibe uma
  mensagem de agradecimento via JavaScript ao ser enviado (sem back-end).

## API utilizada

**ViaCEP** — `https://viacep.com.br/ws/{cep}/json/`
Serviço gratuito e sem necessidade de chave de API. Usado na seção
"Consulte sua entrega" para validar o CEP informado e devolver
logradouro, bairro, cidade e UF.

## Como rodar localmente

Não há dependências. Basta abrir `index.html` diretamente no navegador,

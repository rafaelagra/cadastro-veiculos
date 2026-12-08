# Cadastro de Veículos – Mão na Massa 2

Atividade **Mão na Massa 2** da Unidade Curricular **Desenvolvimento Web III**
(Curso Técnico em Informática para Internet – IFSC).

Aplicação **React** que apresenta um formulário para cadastro de veículos no
sistema norteador.

## O que a aplicação faz

1. **Valida os dados enquanto o usuário digita**, usando o hook `useState` e o
   evento JavaScript `onChange`. Cada campo mostra sua mensagem de erro na hora.
2. **Habilita o botão Salvar somente quando todos os dados são válidos**, usando
   o hook `useEffect`, que observa os estados do formulário e atualiza o estado
   `formularioValido`.
3. **Constrói e mostra uma requisição POST** que poderia ser enviada a um
   endpoint REST, com o cabeçalho `Content-Type: application/json` e o corpo em
   JSON (`JSON.stringify`) contendo os dados informados.

> O endpoint `https://api.example.com/veiculos` é **ilustrativo**: a requisição
> é apenas montada e exibida na tela, não é enviada a nenhum servidor.

## Campos e regras de validação

| Campo  | Regra |
|--------|-------|
| Placa  | Obrigatória. Formato antigo `ABC1234` ou Mercosul `ABC1D23` (aceita hífen e minúsculas) |
| Marca  | Obrigatória. Mínimo de 2 caracteres |
| Modelo | Obrigatório. Mínimo de 2 caracteres |
| Ano    | Obrigatório. 4 dígitos, entre 1900 e o ano atual + 1 |
| Cor    | Obrigatória. Mínimo de 3 caracteres |

## Onde estão os hooks

Todo o código da lógica está em
[`src/componentes/FormularioVeiculo/index.jsx`](src/componentes/FormularioVeiculo/index.jsx):

- `useState`: estados `dados`, `erros`, `formularioValido` e `requisicao`;
- `onChange`: função `handleChange`, ligada aos 5 campos;
- `useEffect`: observa `[dados, erros]` e chama `setFormularioValido`;
- `JSON.stringify`: dentro de `handleSubmit`, monta o corpo da requisição POST.

## Estrutura

```
src/
├── main.jsx                          ← renderiza o App na <div id="root">
├── App.jsx                           ← título da página + <FormularioVeiculo />
├── App.css                           ← estilos (layout responsivo)
├── index.css                         ← estilos globais
└── componentes/
    └── FormularioVeiculo/
        └── index.jsx                 ← formulário, hooks e requisição POST
```

## Como executar

Pré-requisito: [Node.js](https://nodejs.org) (versão LTS).

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:5173` no navegador.

## Tecnologias

React 19 + Vite 8, sem bibliotecas adicionais.

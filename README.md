# Notas Rápidas no Terminal

Aplicação de linha de comando em Node.js para gerenciar notas de texto direto do terminal. As notas são salvas como arquivos `.txt` na pasta `notes/`.

Este projeto é a resolução de um exercício de um curso de Node.js e utiliza apenas módulos nativos (`fs`, `path` e `readline`), sem dependências externas.

## Funcionalidades

- **Listar notas** existentes
- **Ler** o conteúdo de uma nota
- **Criar** uma nova nota
- **Excluir** uma nota
- Loop de menu para executar várias ações em sequência

## Requisitos

- [Node.js](https://nodejs.org/) instalado (testado na versão 20)

## Como executar

```bash
node index.js
```

Ao iniciar, um menu é exibido no terminal. Basta digitar o número da opção desejada e seguir as instruções na tela.

```
------------------------------
Notas Rápidas no Terminal v1.0
------------------------------

Escolha uma opção:
1. listar notas
2. ler uma nota
3. criar uma nova nota
4. excluir uma nota
x. sair
```

## Estrutura do projeto

```
.
├── index.js     # Código principal da aplicação
├── notes/       # Pasta onde as notas são armazenadas
└── README.md
```

> A pasta `notes/` é criada automaticamente na primeira execução, caso não exista.

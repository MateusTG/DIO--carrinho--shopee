# 🛍️ Carrinho de Compras Shopee

Sistema de carrinho de compras inspirado na Shopee desenvolvido em Node.js, executado no terminal. O sistema permite que o usuário interaja para adicionar, remover e modificar produtos no carrinho, com cálculos automáticos de totais e quantidades.

## 📋 Descrição

Desenvolva um sistema de carrinho de compras inspirado na Shopee utilizando Node.js, executado no terminal. O usuário poderá interagir com o sistema para adicionar, remover e modificar produtos no carrinho, com cálculos automáticos de totais e quantidades de produtos. Toda a lógica de gerenciamento do carrinho será controlada no backend, simulando uma experiência de compra sem a necessidade de uma interface gráfica.

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado (versão 14 ou superior)

### Instalação
Não há dependências externas necessárias. O projeto utiliza apenas módulos nativos do Node.js.

### Execução
```bash
npm start
```

Ou diretamente:
```bash
node src/index.js
```

## ✨ Funcionalidades

O sistema oferece um menu interativo com as seguintes opções:

1. **📦 Adicionar item ao carrinho**
   - Permite adicionar produtos com nome, preço e quantidade
   - Validação de dados de entrada

2. **❌ Remover item do carrinho**
   - Remove itens pelo número de índice
   - Exibe confirmação visual

3. **✏️ Modificar item do carrinho**
   - Permite alterar a quantidade de um item
   - Permite alterar o preço de um item
   - Mantém valores atuais se não informados

4. **📋 Listar itens do carrinho**
   - Exibe todos os itens com formatação organizada
   - Mostra preço unitário, quantidade e subtotal por item
   - Exibe o total geral do carrinho

5. **💰 Ver total do carrinho**
   - Calcula e exibe o valor total de todos os itens

6. **🚪 Sair**
   - Encerra o programa mostrando o total final

## 🏗️ Estrutura do Projeto

```
DIO carrinho shopee/
├── src/
│   ├── index.js                 # Arquivo principal com interface interativa
│   └── services/
│       ├── cart.service.js      # Serviços de gerenciamento do carrinho
│       └── item.service.js      # Serviços de criação de itens
├── package.json
└── readme.md
```

## 📝 Domínio da Aplicação

- **Carrinho**: Gerencia uma coleção de itens
- **Itens**: Produtos com nome, preço, quantidade e subtotal calculado automaticamente

## 🎯 Características Técnicas

- Interface interativa no terminal usando `readline` (módulo nativo do Node.js)
- Validação de entrada de dados
- Cálculos automáticos de subtotais e totais
- Formatação amigável de valores monetários
- Mensagens de confirmação e erro claras

## 👨‍💻 Autor

mtgonzaga

## 📄 Licença

ISC
import readline from 'readline';
import createItem from "./services/item.service.js";
import * as cartService from "./services/cart.service.js";

const cart = [];

// Configuração do readline para entrada de dados
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função auxiliar para fazer perguntas ao usuário
function question(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

// Função para exibir o menu principal
function displayMenu() {
    console.log("\n" + "=".repeat(60));
    console.log("🛍️  CARRINHO DE COMPRAS SHOPEE");
    console.log("=".repeat(60));
    console.log("1. 📦 Adicionar item ao carrinho");
    console.log("2. ❌ Remover item do carrinho");
    console.log("3. ✏️  Modificar item do carrinho");
    console.log("4. 📋 Listar itens do carrinho");
    console.log("5. 💰 Ver total do carrinho");
    console.log("6. 🚪 Sair");
    console.log("=".repeat(60));
}

// Função para adicionar item
async function handleAddItem() {
    console.log("\n📦 ADICIONAR ITEM AO CARRINHO");
    console.log("-".repeat(60));
    
    const name = await question("Nome do produto: ");
    if (!name.trim()) {
        console.log("\n❌ Nome do produto não pode estar vazio!\n");
        return;
    }
    
    const priceInput = await question("Preço unitário (R$): ");
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        console.log("\n❌ Preço inválido! Digite um valor numérico maior que zero.\n");
        return;
    }
    
    const quantityInput = await question("Quantidade: ");
    const quantity = parseInt(quantityInput);
    if (isNaN(quantity) || quantity <= 0) {
        console.log("\n❌ Quantidade inválida! Digite um número inteiro maior que zero.\n");
        return;
    }
    
    const item = await createItem(name.trim(), price, quantity);
    await cartService.addItem(cart, item);
}

// Função para remover item
async function handleRemoveItem() {
    if (cart.length === 0) {
        console.log("\n❌ Seu carrinho está vazio!\n");
        return;
    }
    
    console.log("\n❌ REMOVER ITEM DO CARRINHO");
    console.log("-".repeat(60));
    await cartService.listItems(cart);
    
    const indexInput = await question("Digite o número do item que deseja remover: ");
    const index = parseInt(indexInput) - 1;
    
    if (isNaN(index) || index < 0) {
        console.log("\n❌ Número inválido!\n");
        return;
    }
    
    await cartService.removeItem(cart, index);
}

// Função para modificar item
async function handleUpdateItem() {
    if (cart.length === 0) {
        console.log("\n❌ Seu carrinho está vazio!\n");
        return;
    }
    
    console.log("\n✏️  MODIFICAR ITEM DO CARRINHO");
    console.log("-".repeat(60));
    await cartService.listItems(cart);
    
    const indexInput = await question("Digite o número do item que deseja modificar: ");
    const index = parseInt(indexInput) - 1;
    
    if (isNaN(index) || index < 0 || index >= cart.length) {
        console.log("\n❌ Número inválido!\n");
        return;
    }
    
    const item = cart[index];
    console.log(`\nItem selecionado: ${item.name}`);
    console.log(`Preço atual: R$ ${item.price.toFixed(2)}`);
    console.log(`Quantidade atual: ${item.quantity}`);
    
    const quantityInput = await question("\nNova quantidade (ou pressione Enter para manter): ");
    let newQuantity = item.quantity;
    if (quantityInput.trim()) {
        const parsedQuantity = parseInt(quantityInput);
        if (isNaN(parsedQuantity) || parsedQuantity <= 0) {
            console.log("\n❌ Quantidade inválida! Mantendo quantidade atual.\n");
        } else {
            newQuantity = parsedQuantity;
        }
    }
    
    const priceInput = await question("Novo preço (R$) ou pressione Enter para manter: ");
    let newPrice = null;
    if (priceInput.trim()) {
        const parsedPrice = parseFloat(priceInput);
        if (isNaN(parsedPrice) || parsedPrice <= 0) {
            console.log("\n❌ Preço inválido! Mantendo preço atual.\n");
        } else {
            newPrice = parsedPrice;
        }
    }
    
    await cartService.updateItem(cart, index, newQuantity, newPrice);
}

// Função para listar itens
async function handleListItems() {
    await cartService.listItems(cart);
}

// Função para calcular total
async function handleCalculateTotal() {
    if (cart.length === 0) {
        console.log("\n❌ Seu carrinho está vazio!\n");
        return;
    }
    
    const total = await cartService.calculateTotal(cart);
    console.log("\n" + "=".repeat(60));
    console.log(`💰 TOTAL DO CARRINHO: R$ ${total.toFixed(2)}`);
    console.log("=".repeat(60) + "\n");
}

// Função principal do programa
async function main() {
    console.log("\n" + "⭐".repeat(30));
    console.log("   Bem-vindo ao Carrinho de Compras Shopee!");
    console.log("⭐".repeat(30));
    
    let running = true;
    
    while (running) {
        displayMenu();
        const choice = await question("\nEscolha uma opção: ");
        
        switch (choice.trim()) {
            case '1':
                await handleAddItem();
                break;
            case '2':
                await handleRemoveItem();
                break;
            case '3':
                await handleUpdateItem();
                break;
            case '4':
                await handleListItems();
                break;
            case '5':
                await handleCalculateTotal();
                break;
            case '6':
                console.log("\n" + "=".repeat(60));
                console.log("👋 Obrigado por usar o Carrinho de Compras Shopee!");
                if (cart.length > 0) {
                    const total = await cartService.calculateTotal(cart);
                    console.log(`💰 Total final: R$ ${total.toFixed(2)}`);
                }
                console.log("=".repeat(60) + "\n");
                running = false;
                break;
            default:
                console.log("\n❌ Opção inválida! Por favor, escolha uma opção de 1 a 6.\n");
                break;
        }
    }
    
    rl.close();
}

// Inicia o programa
main().catch((error) => {
    console.error("\n❌ Erro inesperado:", error);
    rl.close();
    process.exit(1);
});

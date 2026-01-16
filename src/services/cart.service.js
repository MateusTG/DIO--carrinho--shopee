//Quais ações meu carrinho deve fazer?

//adicionar item
async function addItem(userCart, item) {
    userCart.push(item);
    console.log(`\n✅ Item "${item.name}" adicionado ao carrinho!\n`);
    return userCart;
}

//atualizar item
async function updateItem(userCart, index, newQuantity, newPrice = null) {
    if(index >= 0 && index < userCart.length) {
        const item = userCart[index];
        if(newQuantity !== undefined && newQuantity > 0) {
            item.quantity = newQuantity;
        }
        if(newPrice !== null && newPrice > 0) {
            item.price = newPrice;
        }
        console.log(`\n✅ Item "${item.name}" atualizado com sucesso!\n`);
        return true;
    }
    console.log("\n❌ Índice inválido!\n");
    return false;
}

//remover item por índice
async function removeItem(userCart, index) {
    if(index >= 0 && index < userCart.length) {
        const removedItem = userCart[index];
        userCart.splice(index, 1);
        console.log(`\n✅ Item "${removedItem.name}" removido do carrinho!\n`);
        return true;
    }
    console.log("\n❌ Índice inválido!\n");
    return false;
}

//limpar carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);
    if(index !== -1) {
        userCart.splice(index, 1);
    }
}

//listar itens  
async function listItems(userCart) {
    console.log("\n" + "=".repeat(60));
    console.log("🛒 SEU CARRINHO DE COMPRAS - SHOPEE");
    console.log("=".repeat(60));
    
    if (userCart.length === 0) {
        console.log("Seu carrinho está vazio! Adicione produtos para começar.");
        console.log("=".repeat(60) + "\n");
        return;
    }
    
    userCart.forEach((item, index) => {
        const subtotal = item.subTotal().toFixed(2);
        console.log(`\n${index + 1}. ${item.name}`);
        console.log(`   Preço unitário: R$ ${item.price.toFixed(2)}`);
        console.log(`   Quantidade: ${item.quantity}`);
        console.log(`   Subtotal: R$ ${subtotal}`);
    });
    
    const total = await calculateTotal(userCart);
    console.log("\n" + "-".repeat(60));
    console.log(`💰 TOTAL DO CARRINHO: R$ ${total.toFixed(2)}`);
    console.log("=".repeat(60) + "\n");
}

//calcular total
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subTotal(), 0);
    return result;
}



//salvar carrinho
async function saveCart(userCart) {

}

//carregar carrinho
async function loadCart(userCart) {

}

export { addItem, removeItem, listItems, calculateTotal, deleteItem, updateItem, saveCart, loadCart } 
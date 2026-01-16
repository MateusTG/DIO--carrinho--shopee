//Quais ações meu item deve fazer?

//Criar item
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subTotal: () => price * quantity,
    }
}

//Atualizar item
async function updateItem(item, name, price, quantity) {

}   

//Deletar item
async function deleteItem(item) {

}

//Listar itens
async function listItems() {

}

//Calcular total
async function calculateTotal(item) {

}

export default createItem
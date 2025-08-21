import "./ItemCard.css"

function ItemCard ({name, qty, purpose, id}) {


return (
    <div id={id}>
        <h3>{name}</h3>
        <p>Quantity: {qty}</p>
        <p>Purpose: {purpose}</p>
    </div>
)
}

export default ItemCard
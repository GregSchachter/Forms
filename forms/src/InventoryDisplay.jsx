import ItemCard from "./ItemCard"
import ItemAction from "./ItemAction"
import "./InventoryDisplay.css"

function InventoryDisplay({inventory, deleteItem}) {

const deleteFunc = id => {
    deleteItem(id)
}

return (
    <div id='inventory'>
        <h2>Inventory</h2>
        {inventory.map((item) => (
            <div className="items">
            <ItemCard key={item.id} id={item.id} name={item.name} qty={item.qty} purpose={item.purpose}/>
            <ItemAction id={item.id} deleteFunc={deleteFunc}/>
           </div>
        ))}
    </div>
)
}

export default InventoryDisplay
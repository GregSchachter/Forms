import { useState } from "react";
import ItemForm from "./ItemForm";
import InventoryDisplay from "./InventoryDisplay";

function SpacecraftBuilder() {
 const [inv, setInv] = useState([]);

const submit = (name, qty, purpose, id) => {
    setInv(item => ([
        ...item,
        {id, name, qty, purpose}
    ]))
}

const deleteItem = (id) => {
    let obj = inv.find(i => i.id === id)
    let idx = inv.indexOf(obj)
    setInv(i => ([
        ...i.slice(0,idx), ...i.slice(idx+1)
    ]))
}


 return (
    <div>
        <h1>Spacecraft Builder</h1>
        <ItemForm submit = {submit}/>
        <InventoryDisplay inventory = {inv} deleteItem={deleteItem}/>
    </div>
 )
}

export default SpacecraftBuilder
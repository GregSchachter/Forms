import {useState} from "react"
import "./ItemForm.css"

function ItemForm({submit}) {
 const [item, setItem] = useState({
    name:"",
    qty: "",
    purpose: "",
    agree: false,
 })

 const [val, setVal] = useState({
    name: false,
    qty: false,
    purpose: false,
    agree: false
 })

    const handleChange = (e) => {
        const {name, value} = e.target;
        if(value === ""){
            setVal(v => ({
                ...v,
                [name]: false
            }))
        }
        else{
            setVal(v => ({
                ...v,
                [name]: true
            }))
            
        }
        
        setItem(i => ({
            ...i,
            [name]: value
        }))
    
    }
    const handleAgreeChange = e => {
        setVal(v => ({
                ...v,
                agree: e.target.checked
            }))
        setItem(i => ({
            ...i,
            agree: e.target.checked
        }))
    }

    const handleSubmit = e => {
        e.preventDefault()
        const nameInput = document.getElementById('name')
        const qtyInput = document.getElementById('qty')
        const purposeInput = document.getElementById('purpose')
        const agreeInput = document.getElementById('checkbox')

        if(!Object.values(val).every(Boolean)){
          val.name === true ? nameInput.style.borderColor = 'white' : nameInput.style.borderColor = 'red'
          val.qty === true ? qtyInput.style.borderColor = 'white' : qtyInput.style.borderColor = 'red'
          val.purpose === true ? purposeInput.style.borderColor = 'white' : purposeInput.style.borderColor = 'red'
          val.agree === true ? agreeInput.style.borderColor = 'white' : agreeInput.style.borderColor = 'red'
            return
        }
        else{
            nameInput.style.borderColor = 'white'
            qtyInput.style.borderColor = 'white'
            purposeInput.style.borderColor = 'white'
            agreeInput.style.borderColor = 'white'
        }
        let id = Math.random() * 5000
        submit(item.name, item.qty, item.purpose, id)
        setItem( {
        name:"",
        qty: "",
        purpose: "",
        agree: false 
    })
        setVal( {
        name:false,
        qty: false,
        purpose: false,
        agree: false 
    })
    
    }

    return (
        <div id='form'>
            <h2>Add an Item to the Inventory</h2>
        <form onSubmit={handleSubmit}>
            <input 
                id = 'name' 
                type='text' 
                placeholder="Name" 
                onChange={handleChange} 
                value={item.name} 
                name='name'
            />

            <input 
                id = 'qty' 
                type='text' 
                placeholder="Quantity" 
                onChange={handleChange} 
                value={item.qty} 
                name='qty'
            />

            <textarea 
                id = 'purpose' 
                placeholder="Purpose" 
                onChange={handleChange} 
                value={item.purpose} 
                name='purpose'
            />
            <div id='checkbox'>
            <input 
                id = 'agreeBox'
                type="checkbox"
                name="agree"
                onChange={handleAgreeChange}
                checked = {item.agree}
            />
            
            <label htmlFor="agreeBox">Agree to Terms</label>
            </div>
            <button id="addBtn" type="submit">Add</button>
            
        </form>
        </div>
    )
}

export default ItemForm
import "./ItemAction.css"

function ItemAction({deleteFunc, id}) {
const handleClick = e => {
    // console.log(e.target.id)
    deleteFunc(id)
}

return (
    <button className="deleteBtn" id={id} onClick={handleClick}>Delete</button>
)
}

export default ItemAction
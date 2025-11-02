import { useState } from "react";
import Alert from "./Alert";
import "./App.css";
import List from "./List";

function App() {
    const [name, setName] = useState("");
    const [list, setList] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [alert, setAlert] = useState({ show: false, msg: "", type: "" });

    const handleOnSubmit = (e) => {
        e.preventDefault();
        if (!name) {
            showAlert(true, "please enter value", "danger");
        } else if (name && isEditing) {
            setList(list.map(item => {
              if(item.id == editId){
                return {...item, title  :name}
              }
              return item
            }))
            setName('')
            setEditId(null)
            setIsEditing(false)
            showAlert(true,'value changed', 'success')
        } else {
            // show alert
            showAlert(true, "your item has been entered  successfuly", "success");
            const newItem = {
                id: new Date().getTime().toString(),
                title: name,
            };
            setList([...list, newItem]);
            setName("");
        }
    };
    const showAlert = (show = false, msg = "", type = "") => {
        setAlert({ show, msg, type });
    };
    const clearList = ()=>{
      showAlert(true,"All items has been removed", "danger")
      setList([])
    }

    const removeItem = (id) =>{
      showAlert(true,"item has been removed", "danger")
      setList(list.filter(item => item.id != id))
    }

    const editItem = (id) =>{
      const specficItem = list.find(item => item.id == id)
      setIsEditing( true)
      setEditId(id)
      setName(specficItem.title)
    }

    return (
        <section className="section-center">
            <form className="grocery-form" onSubmit={handleOnSubmit}>
                {alert.show && <Alert {...alert} removeAlert={showAlert} list={list} />}
                <h3>grocery bud</h3>
                <div className="form-control">
                    <input
                        type="text"
                        className="grocery-input-field"
                        placeholder="e.g. eggs "
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                        }}
                    />
                    <button type="submit" className="submit-btn">
                        {isEditing ? "Edit" : "Submit"}
                    </button>
                </div>
            </form>
            {list.length > 0 && (
                <div className="grocery-container">
                    <List items={list} removeItem={removeItem} editItem={editItem}/>
                    <button className="clear-btn" onClick={clearList}>Clear items</button>
                </div>
            )}
        </section>
    );
}

export default App;

import { useState } from "react";

function PhoneBook(){
    const [contacts,setContacts]= useState([])
    const [text,setText] = useState("")

    const handleSubmit= () =>{
        if (!text.trim()==="")return
        
        setContacts([...contacts,text])
        setText("")

        
    }

    return(
        <div className="container">
            <input type="text" className="input" 
                    value={text}
                    onChange={
                        (e) => setText(e.target.value)
                        
                    }   
                    placeholder="new contact"     
                />
            <button className="btn" onClick={handleSubmit} >Add new contact</button>


                    <ul className="list">
                        {
                            contacts.map(

                                (contact,index) => (
                                    <li key={index} className="item">{contact}</li>

                                )

                            )
                        }

                    </ul>

        </div>
    )
}
export default PhoneBook;
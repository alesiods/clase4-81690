import React, { useEffect, useState } from 'react'

const JsonPlaceHolder = () => {

    const [usuarios, setUsuarios] = useState([])

    useEffect(()=>{
        /* fetch("https://jsonplaceholder.typicode.com/users")
            .then(respuesta=>respuesta.json())
            .then(res=> setUsuarios(res) )
            .catch(error => console.log(error))
 */ 

    try{
        const pedirUsuarios = async () => {
            const respuesta = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await respuesta.json();
            setUsuarios(data)
        }
        pedirUsuarios()
    } catch (error) {
        console.log(error)
    }
    },[])


  return (
    <div>
        <h2>Usuarios de JsonPlaceHolder</h2>
        <ul>
            {
                usuarios.map(usuario =>{
                    return(
                        <li key={usuario.id}>
                            <p>{usuario.username}</p>
                            <p>{usuario.id}</p>
                        </li>
                    )
                })
            }
        </ul>
    </div>
  )
}

export default JsonPlaceHolder
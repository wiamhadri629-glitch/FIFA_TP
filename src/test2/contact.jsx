import { useParams } from "react-router-dom"

export function Contact(){
    const id_test=useParams()
    return(
        <h1>contact {id_test.id}</h1>
    )
}
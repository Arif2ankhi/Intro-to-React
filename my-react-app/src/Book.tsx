interface BookProps {
    name:string
}
export default function Book ({name}: BookProps){
    return <li>Book Name: {name}</li>

 }
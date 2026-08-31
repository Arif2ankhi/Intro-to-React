
interface TaskPropTypes {
    name:string
    isDone:boolean

}
function Task ({name, isDone} :TaskPropTypes){
 let list;
 if(isDone){
    list =<li>Done: {name}</li>
 }
 else{

    list =<li> Not Done: {name}</li>

 }
 return list
   

    // return isDone === true ? <li>Completed :{name}</li>: <li>Pending :{name}</li>
    // return isDone === true && <li>Completed :{name}</li>
    // return isDone === false || <li> Hurry up :{name}</li>
//     if(isDone === true){
//         return (
//         <li>Completed :{name}</li>

//     )
//     }
//     else {
//         return (
//         <li>Pending :{name}</li>

//     ) 

// }

    }
    

    const time = 5> 10 ? 100 : 20;

export default Task
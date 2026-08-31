// import Todo from './Todo'
// import Book from './Book'
// import Users from './Users'

import './App.css'
import Sports from './Sports'
// import Users from './Users'


function App() {


  const books = ['physics ', 'chemistry ' , 'math', 'Biology','English', 'Bengali']
  // books.map(book =>)
  return (
    <>
        
          <h1>My React</h1>
          <Sports></Sports>
          {/* <Users></Users> */}
          
          {/* {
            books.map(book => <Book name={book}></Book>)
          } */}
          {/* {
            books.map(book => <li>{book}</li>)
          } */}
          {/* <Task name= 'finish module' isDone={true}></Task>
          <Task name= 'Facebooking time wasting' isDone={true}></Task>
          <Task name= 'mobile charge' isDone={false}></Task> */}
          {/* <Todo task ='Practice Javascript' time ='5am'></Todo>
          <Todo task ='Take a shower' time= '7am'></Todo>
          <Todo task ='no social media today' ></Todo> */}
          
          {/* <button disabled></button>
          <img src="" alt="" /> */}
          {/* <Person></Person>
          <Gadgets></Gadgets> */}
          {/* <Student name = 'Subidha badhi' gpa='3.51'></Student>
          <Student name ='pati leader'></Student>
          <Student></Student> */}
          {/* <Developer language ='Javascript' experience = '3'></Developer>
          <Developer language='Java' expereince = '4'></Developer> */}
      </>
          )
}


// function Developer (props){
//   console.log(props);
//   return(
//     <div className='student'>
//       <h4>Programming Language: {props.language}</h4>
//       <p>Yeasrs of Experience: {props.experince}</p>
//     </div>
    
//   )
// }


// function Student (props){
//   console.log('inside the student component', props);
//   console.log(props.name);
// const studentStyle = {
//   border: '2px solid red',
//   borderRadius: '10px',
//   margin: '10px'
// }

//   return (
//     <div style ={studentStyle} >
//       <h3>Name:{props.name}</h3>
//       <p>Grade:</p>
//     </div>
//   )
// }
      
        
//       function Person(){
//         return <p>I am here.</p>
       

//       } 
    
//       function Gadgets (){
//         const money= 56000;
//         return (
//           <>
//           <p>Phone {3+9}</p>
//           <p>Laptop {money}</p>
//           <p>Headset</p>
//           </>
//         )
//       }

     

    

      
    


export default App








import Student from './components/student' 

function App(){
    return (
        <div>
               <h1>Student portfolio</h1>
              <Student
              name="Santanu"
              age={34}
              course="IT"
              
              /> 


              
             <Student name="Rahul" age={21} course="Computer Science" />


        </div>
    )
}


export default App
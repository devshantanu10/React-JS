
import Navbar from './components/Navbar';
import Students from './components/Students';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <div className="heading">
        <h1>Our Students</h1>
        <p>Meet the students of StudentsHub</p>
      </div>

      <div className="student-container">

        <Students
          studentname="Santanu Kumar Poudel"
          age={25}
          course="AI"
        />

        <Students
          studentname="Sarita Poudel"
          age={22}
          course="Computer Science"
        />

        <Students
          studentname="Sava Gautam"
          age={23}
          course="Web Development"
        />

      </div>
    </div>
  );
}

export default App;

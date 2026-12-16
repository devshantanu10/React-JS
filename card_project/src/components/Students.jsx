
import './Student.css';

function Students(props) {
  return (
    <div className="student-card">
      <div className="student-badge">STUDENT</div>

      <h2>{props.studentname}</h2>

      <p>Age: <span>{props.age}</span></p>

      <p>Course: <span>{props.course}</span></p>

      <button className="profile-btn">View Profile</button>
    </div>
  );
}

export default Students;

function Student (props){
    return (
        <div>
            <p>{props.name}</p>
            <p>{props.age}</p>
            <p>{props.course}</p>
        </div>
    );
}

export default Student;
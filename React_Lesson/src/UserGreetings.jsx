function UserGreeting(props){


    if(props.isLoggedIn){
        return <h2>Welcome{props.username}</h2>
    }
    else{
        return <h2>please login to continue</h2>
    }

}


export default UserGreeting
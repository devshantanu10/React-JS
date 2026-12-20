function UserGreeting(props) {
    
  const welcomemessage = 
    <h2 className="welcome-message">welcome {props.username}</h2>
  


  const login= <h2 className="login">Please login to continue </h2>


  return(props.isLoggedIn ? welcomemessage : login);

  
};

export default UserGreeting;

import PropTypes from 'prop-types';

function UserGreeting({
  isLoggedIn = false,
  username = "Guest"
}) {

  const welcomeMessage =
    <h2 className="welcome-message">
      Welcome {username}
    </h2>;

  const login =
    <h2 className="login">
      Please login to continue
    </h2>;

  return isLoggedIn ? welcomeMessage : login;
}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string
};

export default UserGreeting; 




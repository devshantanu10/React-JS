
import PropTypes from 'prop-types';

function UserGreeting(props) {

  const welcomeMessage =
    <h2 className="welcome-message">
      Welcome {props.username}
    </h2>;

  const login =
    <h2 className="login">
      Please login to continue
    </h2>;

  return props.isLoggedIn ? welcomeMessage : login;
}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string
};

UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: 'guest'
};

export default UserGreeting;

export default function authHeader() {
  let userState = JSON.parse(sessionStorage.getItem('userState'));

  if (userState && userState.user.accessToken) {
    return { Authorization: 'Bearer ' + userState.user.accessToken };
  } else {
    return {};
  }
}

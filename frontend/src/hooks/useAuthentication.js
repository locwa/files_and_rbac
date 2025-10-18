import axios from 'axios'

export function UseAuthentication() {
  const BASE_URL = 'http://localhost:3000'
  async function login(username, password) {
    // complete function here   
    console.log(username)
    console.log(password)
    return await axios.post(`${BASE_URL}/auth/login`, {
      username: username,
      password: password
    }, { withCredentials: true })
  }

  async function logout() {
    // complete function here
  }

  return {
    login,
    logout,
  };
}
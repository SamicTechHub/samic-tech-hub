import axios from "axios"
import Router from "next/router"
import { BASE_URL } from "./constants"
import { logOut } from "../redux/slices/authSlice"

// GET an admin-only endpoint using the token issued by the backend at login.
// If the backend rejects the token, sign out and go back to the login page.
export const adminGet = async (path, token, dispatch) => {
  try {
    const response = await axios.get(`${BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return response.data
  } catch (error) {
    if (error.response?.status === 401) {
      dispatch(logOut())
      Router.push("/admin/auth/login")
    }
    throw error
  }
}

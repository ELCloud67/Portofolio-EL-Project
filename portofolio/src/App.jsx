import { Outlet } from "react-router"
import useAuthStore from "./store/AuthStore"
import { useEffect } from "react"

function App() {
  const fetchUser=useAuthStore((state)=>state.fetchUser)
  useEffect(()=>{
    fetchUser()
  },[fetchUser])
  return (
   <Outlet/>
  )
}

export default App

import { create } from 'zustand'
import { getApiErrorMessage, getCurrentUser, login, logout, updateProfileRequest } from '../api'

const useAuthStore = create((set) => ({
  user: null,
  status: 'unknown',
  error: null,

  clearError: () => set({ error: null }),

  fetchUser: async () => {
    set({ error: null })
    try {
      const user = await getCurrentUser()
      set({ user, status: 'authenticated' })
      return user
    } catch {
      set({ user: null, status: 'guest' })
      return null
    }
  },

  login: async ({ email, password }) => {
    set({ error: null })
    try {
      const result = await login({ email, password })
      set({ user: result.user, status: 'authenticated', error: null })
      return result.user
    } catch (error) {
      const message = getApiErrorMessage(error)
      set({ user: null, status: 'guest', error: message })
      throw error
    }
  },

  logout: async () => {
    try {
      await logout()
    } finally {
      set({ user: null, status: 'guest', error: null })
    }
  },
  updateProfile:async({name,email,currentPassword,newPassword})=>{
    set({error:null})
    try {
      const user=await updateProfileRequest({
        name,
        email,
        currentPassword,
        newPassword
      })
      set({user,status:'authenticated', error:null})
      return user
    } catch (error) {
      const message=getApiErrorMessage(error)
      set({error:message})
      throw error
    }
  }
}))

export default useAuthStore

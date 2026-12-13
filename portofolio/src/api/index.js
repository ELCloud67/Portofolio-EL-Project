import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

export function getApiErrorMessage(error) {
  const data = error.response?.data
  if (Array.isArray(data?.details) && data.details.length > 0) {
    return data.details.map((item) => item.message).join(' ')
  }
  return data?.message || 'tidak dapat terhubung ke server'
}

export async function login({ email, password }) {
  const { data } = await api.post('/api/auth/login', { email, password })
  return data
}

export async function logout() {
  const { data } = await api.post('/api/auth/logout')
  return data
}

export async function getCurrentUser() {
  const { data } = await api.get('/api/auth/info-user')
  return data.user
}

export async function updateProfileRequest({name,email,currentPassword,newPassword}){
  const {data}=await api.put('/api/auth/profile',{
    name,
    email,
    currentPassword,
    newPassword
  })
  return data.user
}

export async function getPortofolioSummary(){
  const {data}=await api.get('/api/portofolio/summary')
  return data.data
}

export async function getPortofolioSettings(section){
  const {data}=await api.get(`/api/portofolio/settings/${section}`)
  return data.data
}

export async function updatePortofolioSetting(section, payload){
  const {data}=await api.put(`/api/portofolio/settings/${section}`, payload)
  return data.data
}

export async function createPortofolioResource(resource,payload){
  const {data}=await api.post(`/api/portofolio/${resource}`,payload)
    return data.data

}

export async function listPortofolioList(resource){
  const {data}=await api.get(`/api/portofolio/${resource}`)
  return data.data
}
export async function updatePortofolioResource(resource,id,payload){
  const {data}=await api.put(`/api/portofolio/${resource}/${id}`,payload)
  return data.data
}
export async function deletePortofolioResource(resource,id){
  const {data}=await api.delete(`/api/portofolio/${resource}/${id}`)
  return data
}

export async function uploadPortofolioImage(file){
  const formData=new FormData()
  formData.append('image',file)
  const {data}=await api.post('/api/portofolio/upload', formData)
  const relativeUrl=data.data.url
  const baseURL=import.meta.env.VITE_API_URL || 'https://localhost:5001'
  return{
    ...data.data,
    url:relativeUrl.startsWith('http')
    ? relativeUrl
    :`${baseURL}${relativeUrl}`
  }
  
}
export default api

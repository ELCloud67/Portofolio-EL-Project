import React,{useState,useEffect} from 'react'
import {
    getApiErrorMessage,
    getPortofolioSettings,
    updatePortofolioSetting
} 
from "../../api"
import PageHeader from './PageHeader'


function SettingEditor({section,title,description,emptyValue,renderField,serialize,deserialize}) {
  const [value, setValue]=useState(emptyValue)
  const [loading, setLoading]=useState(true)
  const [saving, setSaving]=useState(false)
  const [error, setError]=useState("")
  const [success, setSuccess]=useState("")
  useEffect(()=>{
    let active=true
    async function load(){
      setLoading(true)
      setError("")
      try {
        const data=await getPortofolioSettings(section)
        if(active) {
          setValue(deserialize?deserialize(data):data)
        }

      } catch (loadError) {
        if(active) {
          setError(getApiErrorMessage (loadError))
        }
      } finally {
        if(active){
          setLoading(false)
        }
      }
    }
    load()
    return ()=>{
      active=false
    }
  }, [section])
  async function handleSubmit(event){
    event.preventDefault()
    setSaving(true)
    setError("")
    setSuccess
    try {
      const payload=serialize?serialize(value): value
      const data=await updatePortofolioSetting(section,payload)
      setValue(deserialize?deserialize(data):data)
      setSuccess("pembaharuan berhasil disimpan")
    } catch (saveError) {
      setError(getApiErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }
  if(loading){
    return(
      <div className='grid min-h-64 place-items-center'>
        <span className='loading loading-spinner loading-lg text-primary'></span>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title={title} description={description}/>
      <form className='card bg-base-100 shadow-sm' onSubmit={handleSubmit}>
        <div className='card-body gap-4'>
          {renderField({value, setValue})}
          {
            error?(
              <div role='alert' className='alert alert-error text-sm'>
                <span>{error}</span>
              </div>
            ):null
          }
          {
            success?(
              <div role='alert' className='alert alert-success text-sm'>
                <span>{success}</span>
              </div>
            ):null
          }
          <div className='card-actions justify-end'>
            <button type='submit' className='btn btn-primary' disabled={saving}>
              {
                saving?<span className='loading loading-spinner'></span>:null
              }
              simpan
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default SettingEditor

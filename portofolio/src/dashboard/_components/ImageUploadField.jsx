import React, { useState } from 'react'
import {getApiErrorMessage,uploadPortofolioImage} from '../../api'

function ImageUploadField({label='upload gambar', value='',onUpload}) {
  const[file,setFile]=useState(null)
  const[upload,setUpload]=useState(false)
  const[error,setError]=useState('')

  async function handleUpload(){
    if(!file){
        setError('pilih file gambar dulu')
        return
    }
    setUpload(true)
    setError('')
    try {
     const data=await uploadPortofolioImage(file)
     onUpload?.(data.url)
     setFile(null)
    } catch (uploadError) {
        setError(getApiErrorMessage(uploadError))
    }finally{
        setUpload(false)
    }
  }
  return (
    <fieldset className='fieldset'>
     <label className='label'>{label}</label>
     <input type='file'
      accept='image/jpeg,image/png,image/webp,image/gif'
      className='file-input w-full'
      onChange={(e)=>{
        setError('')
        setFile(e.target.files?.[0]||null)
      }}
      />
      <div className='mt-2 flex flex-wrap items-center gap-2'>
        <button
        type='button'
        className='btn btn-outline btn-sm'
        disabled={upload || !file}
        onClick={handleUpload}
        >
            {upload?<span 
            className='loading loading-spinner loading-xs'></span>
            :
            null
            }
            Upload
        </button>
        {
            value?(
                <a href={value} target='_blank' rel="noreferrer"
                className='link link-primary text-sm'>lihat gambar</a>
            ):null
        }

      </div>
      {
        value?(
            <img src={value} alt='preview' className='mt-2 h-28 rounded-lg
            object-cover'/>
        ):null
      }
      {error ? (<p className='mt-2 text-sm text-error'>
        {error}
      </p>):null}
    </fieldset>
  )
}

export default ImageUploadField

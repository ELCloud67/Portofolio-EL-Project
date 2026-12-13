import React from 'react'
import SettingEditor from '../_components/SettingEditor'

function Brand() {
  return (
    <SettingEditor
    section="brand"
    title="Brand"
    description="nama dan tautan brand di navbar"
    emptyValue={{name:"",href:"#home"}}
    renderField={({value, setValue})=>(
      <>
      <fieldset className='fieldset'>
        <label className='label' htmlFor='brand-name'>
          Nama
        </label>
        <input
        id='brand-name'
        className='input w-full'
        value={value.neme}
        onChange={(event)=>setValue({...value,name:event.target.value})}
        required
        />
      </fieldset>
      <fieldset className='fieldset'>
        <label className='label' htmlFor='brand-href'></label>
        <input
        id="brand-href"
        className='input w-full'
        value={value.href}
        onChange={(event)=>setValue({...value,href:event.target.value})}
        />
      </fieldset>
      </>
    )}
    />
  )
}

export default Brand
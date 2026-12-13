import CollectionManager from "../_components/CollectionManager"
const emptyForm={
  name:"",
  category:"",
  icon:"code-2",
  order_index:0
}
function Skills() {
  return (
    <CollectionManager
    resource="skills"
    title="Skills"
    description="kelolah skill anda yang dikelompokan berdasarkan kategori"
    emptyForm={emptyForm}
    columns={[
      {key:"name",label:"Nama"},
      {key:"category",label:"Kategori"},
      {key:"icon",label:"Icon"},
      {key:"order_index",label:"Urutan"}
    ]}
    toFormValues={(item)=>({
      name:item.name,
      category:item.category || "General",
      icon:item.icon || "code-2",
      order_index:item.order_index ||0
    })}
    toPayload={(form)=>({
      ...form,
      order_index:Number(form.order_index)||0
    })}
    renderFormFields={({form,setForm})=>(
    <div className='grid gap-4 md:grid-cols-2'>
      <fieldset className='fieldset'>
        <label>Nama</label>
        <input
        className='input w-full'
        value={form.name}
        onChange={(e)=>setForm({...form, name:e.target.value})}
        />
      </fieldset>
      <fieldset className='fieldset'>
        <label>Kategori</label>
        <input
        className='input w-full'
        value={form.category}
        onChange={(e)=>setForm({...form, category:e.target.value})}
        />
      </fieldset>
      <fieldset className='fieldset'>
        <label>Icon</label>
        <input
        className='input w-full'
        value={form.icon}
        onChange={(e)=>setForm({...form, icon:e.target.value})}
        />
      </fieldset>
      <fieldset className='fieldset'>
        <label>Urutan</label>
        <input
        type="number"
        className='input w-full'
        value={form.order_index}
        onChange={(e)=>setForm({...form, order_index:e.target.value})}
        />
      </fieldset>
    </div>
    )}
    />
  )
}

export default Skills
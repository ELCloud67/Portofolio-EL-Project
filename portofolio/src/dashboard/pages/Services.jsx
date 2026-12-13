import CollectionManager from "../_components/CollectionManager"
const emptyForm= {
  title: "",
  description: "",
  price: "",
  icon: "code-2",
  order_index: 0
}

function Services() {
  return (
    <CollectionManager
    resource="services"
    title="Services"
    description="CRUD layanan yang tampil"
    emptyForm={emptyForm}
    columns={[
      {key:"title",label:"Judul"},
      {key:"price",label:"Harga"},
      {key:"icon", label:"Icon"},
    ]}
    toFormValues={(item)=>({
      title:item.title || "",
      description:item.description || "",
      price:item.price || "",
      icon:item.icon || "code-2",
      order_index:item.order_index || 0,
    })}
    toPayload={(form)=>({
      ...form,
      order_index:Number(form.order_index) || 0
    })}
    renderFormFields={({form,setForm})=>(
      <>
      <div className='grid gap-4 md:grid-cols-2'>
        <fieldset className='fieldset'>
          <label>Judul</label>
          <input
          className='input w-full'
          value={form.title}
          onChange={(e)=>
            setForm({...form, title:e.target.value})
          }
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Harga</label>
          <input
          className='input w-full'
          value={form.price}
          onChange={(e)=>
            setForm({...form, price:e.target.value})
          }
          />
        </fieldset>
      </div>
        <fieldset className='fieldset'>
          <label>Deskirpsi</label>
          <textarea
          className='textarea w-full'
          rows={5}
          value={form.description}
          onChange={(e)=>
            setForm({...form, description:e.target.value})
          }
          />
        </fieldset>
      <div className="grid gap-4 md:grid-cols-2">
        <fieldset className='fieldset'>
          <label>Icon</label>
          <input
          className='input w-full'
          value={form.icon}
          onChange={(e)=>
            setForm({...form, icon:e.target.value})
          }
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Urutan</label>
          <input
          className='input w-full'
          value={form.order_index}
          onChange={(e)=>
            setForm({...form, order_index:e.target.value})
          }
          />
        </fieldset>
      </div>
      </>
    )}
    />
  )
}

export default Services

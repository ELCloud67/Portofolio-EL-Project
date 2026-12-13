import SettingEditor from "../_components/SettingEditor"

function Socials() {
  return (
    <SettingEditor
    section="socials"
    title="Socials"
    description="satu baris type | href | label"
    emptyValue=""
    deserialize={(data)=>
    (data || [])
    .map((item)=> `${item.type} | ${item.href} | ${item.label}`)
    .join("/n")
    }
    serialize={(value)=>
      String(value)
      .split("\n")
      .map((line)=>line.trim())
      .filter(Boolean)
      .map((line)=>{
        const[type,href,...rest]=line.split("|")
        return{
          type: (type || ""),
          href: (href || ""),
          label:rest.join("|").trim()||(type || "").trim(),
        }
      })
    }
    renderField={({value,setValue})=>(
      <fieldset className='fieldset'>
        <label>Daftar Sosial Media</label>
        <textarea
        className='textarea w-full font-mono text-sm'
        rows={8}
        value={value}
        onChange={(e)=>setValue(e.target.value)}
        />
      </fieldset>
    )}
    />
  )
}

export default Socials

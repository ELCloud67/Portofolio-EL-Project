import SettingEditor from "../_components/SettingEditor"
function NavLinksPage() {
  return (
    <SettingEditor
    section="navLinks"
    title="Navigasi"
    description="satu baris: Label | href"
    emptyValue=""
    deserialize={(data)=>
      (data || [])
      .map((item)=>`${item.label} | ${item.href}`)
      .join("\n")
    }
    serialize={(value)=>
      String(value)
      .split("\n")
      .map((item)=>item.trim())
      .filter(Boolean)
      .map((line)=>{
        const [label,...rest]=line.split("|")
        return{
          label:(label||"").trim(),
          href: rest.join("|").trim() ||"#"
        }
      })
    }
    renderField={({value,setValue})=>(
      <fieldset className='fieldset'>
        <label className='label'>Daftar Link</label>
        <textarea
        className="textarea w-full font-mono text-sm"
        rows={10}
        value={value}
        onChange={(e)=>setValue(e.target.value)}
        />
      </fieldset>
    )}
    />
  )
}

export default NavLinksPage

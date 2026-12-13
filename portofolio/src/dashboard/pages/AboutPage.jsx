import SettingEditor from "../_components/SettingEditor"

function AboutPage() {
  return (
    <SettingEditor
     section="about"
     title="About"
     description="paragraf, skill highlight, dan catatan cv"
     emptyValue={{
        paragraphs:[],
        skills:[],
        personality:"",
        cvHref:"#"
     }}
     deserialize={(data)=>({
        paragraphsText: (data.paragraphs || []).join("\n\n"),
        skillsText:(data.skills || []).join(","),
        personality:(data.personality || ""),
        cvHref:data.cvHref || "#"
     })}
     serialize={(value)=>({
        // Perbaikan kecil: pastikan key serialization cocok dengan struktur data backend/state Anda
        paragraphs: value.paragraphsText
        .split(/\n\s*\n/)
        .map((item)=>item.trim())
        .filter(Boolean),
        skills: value.skillsText
        .split(",")
        .map((item)=>item.trim())
        .filter(Boolean),
        personality: value.personality,
        cvHref: value.cvHref
     })}
     renderField={({value, setValue}) => {
        // Tambahkan 'return' di sini agar JSX dirender
        return (
         <>
          <fieldset className='fieldset'>
              <label className='label'>paragraf</label>
              <textarea 
              className='textarea w-full'
              rows={8}
              value={value.paragraphsText || ""}
              onChange={(e) =>
                  setValue({...value, paragraphsText: e.target.value})
              }
              >
              </textarea>
          </fieldset>
          <fieldset className="fieldset">
            <label className='label'>Skill (pisah koma)</label>
            <input
            className='input-w-full'
            value={value.skillsText ||""}
            onChange={(e)=>
               setValue({...value,skillsText:e.target.value})
            }
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className='label'>CV Href</label>
            <input
            className='input-w-full'
            value={value.cvHref ||""}
            onChange={(e)=>
               setValue({...value,cvHref:e.target.value})
            }
            />
          </fieldset>
          </>
        );
     }}
    />
  )
}

export default AboutPage
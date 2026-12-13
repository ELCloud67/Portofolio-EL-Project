import CollectionManager from '../_components/CollectionManager'
import ImageUploadField from '../_components/ImageUploadField'
const emptyForm={
  title:"",
  year:"",
  problem:"",
  solution:"",
  techText:"",
  imageLabel:"",
  imageSrc:"",
  demoHref:"",
  githubHref:"",
  order_index:0,
}

function Projects() {
  return (
    <CollectionManager
    resource="projects"
    title="Projects"
    description="CRUD PROJECT"
    emptyForm={emptyForm}
    columns={[
      {key:"title",label:"Judul"},
      {key:"year",label:"Tahun"},
      {key:"tech",label:"Tech", render:(item)=>(item.tech||[])},
    ]}
    toFormValues={(item)=>({
      title:item.title || "",
      year:item.year || "",
      problem:item.problem || "",
      solution:item.solution || "",
      techText:item.techText || "",
      imageLabel:item.imageLabel || "",
      imageSrc:item.imageSrc || "",
      demoHref:item.demoHref || "",
      githubHref:item.githubHref || "",
      order_index:item.order_index || 0,
    })}
    toPayload={(form)=>({
      title:form.title,
      year:form.year,
      problem:form.problem,
      solution:form.solution,
      tech:form.techText
      .split(",")
      .map((item)=>item.trim())
      .filter(Boolean),
      image:{
        src:form.imageSrc,
        label:form.imageLabel || form.title
      },
      demoHref:form.demoHref,
      githubHref:form.githubHref,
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
          onChange={(e)=>setForm({...form, title:e.target.value})}
          required
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Tahun</label>
          <input
          className='input w-full'
          value={form.year}
          onChange={(e)=>setForm({...form, year:e.target.value})}
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Problem</label>
          <textarea
          className='textarea w-full'
          value={form.problem}
          rows={8}
          onChange={(e)=>setForm({...form, problem:e.target.value})}
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Solution</label>
          <textarea
          className='textarea w-full'
          value={form.solution}
          rows={8}
          onChange={(e)=>setForm({...form, solution:e.target.value})}
          />
        </fieldset>
        <fieldset className='fieldset'>
          <label>Tech (dipisah dengan koma)</label>
          <input
          className='input w-full'
          value={form.techText}
          onChange={(e)=>setForm({...form, techText:e.target.value})}
          />
        </fieldset>
        <ImageUploadField
        label='upload thumbnail project'
        value={form.imageSrc}
        onUpload={(url)=>setForm({...form, imageSrc:url})}
        />
        <div className='grid gap-4 md:grid-cols-2'>
          <fieldset className='fieldset'>
            <label>Image Label</label>
            <input
            className='input w-full'
            value={form.imageLabel}
            onChange={(e)=>setForm({...form, imageLabel:e.target.value})}
            />
          </fieldset>
          <fieldset className='fieldset'>
            <label>Image URL</label>
            <input
            className='input w-full'
            value={form.imageSrc}
            onChange={(e)=>setForm({...form, imageSrc:e.target.value})}
            />
          </fieldset>
          <fieldset className='fieldset'>
            <label>Demo Href</label>
            <input
            className='input w-full'
            value={form.demoHref}
            onChange={(e)=>setForm({...form, demoHref:e.target.value})}
            />
          </fieldset>
          <fieldset className='fieldset'>
            <label>Github Href</label>
            <input
            className='input w-full'
            value={form.githubHref}
            onChange={(e)=>setForm({...form, githubHref:e.target.value})}
            />
          </fieldset>
        </div>
      </div>
      </>
    )}
    />
  )
}

export default Projects

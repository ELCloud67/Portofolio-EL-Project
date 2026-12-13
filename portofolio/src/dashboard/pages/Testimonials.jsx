import CollectionManager from "../_components/CollectionManager"

const emptyForm = {
  name: "",
  role: "",
  company: "",
  quote: "",
  photoLabel: "foto",
  order_index: 0,
}

function Testimonials() {
  return (
    <CollectionManager
      resource="testimonials"
      title="Testimonials"
      description="CRUD Testimonials"
      emptyForm={emptyForm}
      columns={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { 
          key: "quote", 
          label: "Quote", 
          render: (item) =>
            item.quote?.length > 60
              ? `${item.quote.slice(0, 60)}...`
              : item.quote
        },
        { key: "photoLabel", label: "Photo Label" },
        { key: "order_index", label: "Urutan" },
      ]}
      toFormValues={(item) => ({
        name: item.name || "",
        role: item.role || "",
        company: item.company || "",
        quote: item.quote || "",
        photoLabel: item.photoLabel || "foto",
        order_index: item.order_index || 0,
      })}
      toPayload={(form) => ({
        name: form.name,
        role: form.role,
        company: form.company,
        quote: form.quote,
        photo: { label: form.photoLabel },
        order_index: Number(form.order_index) || 0,
      })}
      renderFormFields={({ form, setForm }) => (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <fieldset className="fieldset">
              <label className="label">Nama</label>
              <input
                className="input w-full"
                value={form.name || ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label">Role</label>
              <input
                className="input w-full"
                value={form.role || ""}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label">Company</label>
              <input
                className="input w-full"
                value={form.company || ""}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                required
              />
            </fieldset>
          </div>

          <fieldset className="fieldset">
            <label className="label">Quote</label>
            <textarea
              className="textarea w-full"
              value={form.quote || ""}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              required
            />
          </fieldset>

          <div className="grid gap-4 md:grid-cols-2">
            <fieldset className="fieldset">
              <label className="label">Photo Label</label>
              <input
                className="input w-full"
                value={form.photoLabel || ""}
                onChange={(e) => setForm({ ...form, photoLabel: e.target.value })}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label">Urutan</label>
              <input
                type="number"
                className="input w-full"
                value={form.order_index ?? 0}
                onChange={(e) => setForm({ ...form, order_index: e.target.value })}
                required
              />
            </fieldset>
          </div>
        </>
      )}
    />
  )
}

export default Testimonials
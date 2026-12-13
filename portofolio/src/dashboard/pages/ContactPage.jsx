import SettingEditor from "../_components/SettingEditor";

function ContactPage() {
  return (
    <SettingEditor
      section="contact"
      title="Contact"
      description="whatsapp, email, dan lokasi"
      emptyValue={{
        whatsapp: "",
        whatsappLabel: "",
        email: "",
        location: "",
      }}
      renderField={({ value, setValue }) => (
        <div className="grid gap-4 md:grid-cols-2">
          <fieldset className="fieldset">
            <label className="label">WhatsApp URL</label>
            <input
              className="input w-full"
              value={value.whatsapp || ""}
              onChange={(e) => setValue({ ...value, whatsapp: e.target.value })}
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label">WhatsApp Label</label>
            <input
              className="input w-full"
              value={value.whatsappLabel || ""}
              onChange={(e) =>
                setValue({ ...value, whatsappLabel: e.target.value })
              }
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              className="input w-full"
              value={value.email || ""}
              onChange={(e) => setValue({ ...value, email: e.target.value })}
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label">Lokasi</label>
            <input
              className="input w-full"
              value={value.location || ""}
              onChange={(e) => setValue({ ...value, location: e.target.value })}
              required
            />
          </fieldset>
        </div>
      )}
    />
  );
}

export default ContactPage;
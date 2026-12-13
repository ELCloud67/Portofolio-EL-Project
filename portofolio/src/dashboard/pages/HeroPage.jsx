import SettingEditor from '../_components/SettingEditor'
import ImageUploadField from '../_components/ImageUploadField'

const emptyValue = {
  name: '',
  title: '',
  value: '',
  photo: { src: '', alt: '', label: 'foto profile' },
  primaryCta: { label: '', href: '#project' },
  secondaryCta: { label: '', href: '#contact' },
}

function HeroPage() {
  return (
    <SettingEditor
      section="hero"
      title="Hero"
      description="konten section hero di dalam halaman utama"
      emptyValue={emptyValue}
      renderField={({ value, setValue }) => (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <fieldset className="fieldset">
              <label className="label" htmlFor="nama">Nama</label>
              <input
                id="nama"
                className="input w-full"
                value={value.name}
                onChange={(e) => setValue({ ...value, name: e.target.value })}
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="title">Title</label>
              <input
                id="title"
                className="input w-full"
                value={value.title}
                onChange={(e) => setValue({ ...value, title: e.target.value })}
                required
              />
            </fieldset>
          </div>

          <fieldset className="fieldset">
            <label className="label" htmlFor="proposition">Value Proposition</label>
            <textarea
              id="proposition"
              className="textarea w-full"
              rows={3}
              value={value.value}
              onChange={(e) => setValue({ ...value, value: e.target.value })}
              required
            />
          </fieldset>

          <ImageUploadField
            label="Upload foto hero"
            value={value.photo?.src || ''}
            onUpload={(url) =>
              setValue({ ...value, photo: { ...value.photo, src: url } })
            }
          />

          <div className="grid gap-4 md:grid-cols-3">
            <fieldset className="fieldset">
              <label className="label" htmlFor="photo-url">Photo URL</label>
              <input
                id="photo-url"
                className="input w-full"
                value={value.photo?.src || ''}
                onChange={(e) =>
                  setValue({ ...value, photo: { ...value.photo, src: e.target.value } })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="photo-alt">Photo alt</label>
              <input
                id="photo-alt"
                className="input w-full"
                value={value.photo?.alt || ''}
                onChange={(e) =>
                  setValue({ ...value, photo: { ...value.photo, alt: e.target.value } })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="photo-label">Photo label</label>
              <input
                id="photo-label"
                className="input w-full"
                value={value.photo?.label || ''}
                onChange={(e) =>
                  setValue({ ...value, photo: { ...value.photo, label: e.target.value } })
                }
              />
            </fieldset>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <fieldset className="fieldset">
              <label className="label" htmlFor="primary-cta-label">Primary CTA label</label>
              <input
                id="primary-cta-label"
                className="input w-full"
                value={value.primaryCta?.label || ''}
                onChange={(e) =>
                  setValue({
                    ...value,
                    primaryCta: { ...value.primaryCta, label: e.target.value },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="primary-cta-href">Primary CTA href</label>
              <input
                id="primary-cta-href"
                className="input w-full"
                value={value.primaryCta?.href || ''}
                onChange={(e) =>
                  setValue({
                    ...value,
                    primaryCta: { ...value.primaryCta, href: e.target.value },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="secondary-cta-label">Secondary CTA label</label>
              <input
                id="secondary-cta-label"
                className="input w-full"
                value={value.secondaryCta?.label || ''}
                onChange={(e) =>
                  setValue({
                    ...value,
                    secondaryCta: { ...value.secondaryCta, label: e.target.value },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="secondary-cta-href">Secondary CTA href</label>
              <input
                id="secondary-cta-href"
                className="input w-full"
                value={value.secondaryCta?.href || ''}
                onChange={(e) =>
                  setValue({
                    ...value,
                    secondaryCta: { ...value.secondaryCta, href: e.target.value },
                  })
                }
              />
            </fieldset>
          </div>
        </>
      )}
    />
  )
}

export default HeroPage

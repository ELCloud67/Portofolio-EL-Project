import { useEffect, useState } from "react";
import {
  createPortofolioResource,
  deletePortofolioResource,
  getApiErrorMessage,
  listPortofolioList,
  updatePortofolioResource,
} from "../../api";
import PageHeader from "./PageHeader";

function CollectionManager({
  resource,
  title,
  description,
  columns,
  emptyForm,
  renderFormFields,
  toFormValues,
  toPayload,
  getRowLabel,
}) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const data = await listPortofolioList(resource);
      setItems(data);
    } catch (loadError) {
      setError(getApiErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, [resource]);

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm(toFormValues(item));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = toPayload(form);
      if (editingId) {
        await updatePortofolioResource(resource, editingId, payload);
      } else {
        await  createPortofolioResource(resource, payload);
      }
      resetForm();
      await loadItems();
    } catch (saveError) {
      setError(getApiErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Hapus item ini?")) {
      return;
    }

    setError("");
    try {
      await deletePortofolioResource(resource, id);
      if (editingId === id) {
        resetForm();
      }
      await loadItems();
    } catch (deleteError) {
      setError(getApiErrorMessage(deleteError));
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        action={
          editingId ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetForm}>
              Batal edit
            </button>
          ) : null
        }
      />

      <form className="card bg-base-100 shadow-sm" onSubmit={handleSubmit}>
        <div className="card-body gap-4">
          <h2 className="card-title text-base">
            {editingId ? "Edit item" : "Tambah item"}
          </h2>
          {renderFormFields({ form, setForm })}
          {error ? (
            <div role="alert" className="alert alert-error text-sm">
              <span>{error}</span>
            </div>
          ) : null}
          <div className="card-actions justify-end">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? <span className="loading loading-spinner" /> : null}
              {editingId ? "Update" : "Tambah"}
            </button>
          </div>
        </div>
      </form>

      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          {loading ? (
            <div className="grid min-h-40 place-items-center">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-base-content/60">Belum ada data.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key}>{column.label}</th>
                    ))}
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      {columns.map((column) => (
                        <td key={column.key}>
                          {column.render
                            ? column.render(item)
                            : item[column.key]}
                        </td>
                      ))}
                      <td className="text-right">
                        <div className="join">
                          <button
                            type="button"
                            className="btn btn-ghost btn-xs join-item"
                            onClick={() => startEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-xs join-item text-error"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {getRowLabel && items.length > 0 ? (
            <p className="text-xs text-base-content/50">
              Total {items.length} item
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default CollectionManager;
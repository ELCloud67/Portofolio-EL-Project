import { useEffect, useState } from "react";
import api, {
  deletePortofolioResource,
  getApiErrorMessage,
  listPortofolioList,
} from "../../api";
import PageHeader from "../_components/PageHeader";

export async function sendContactMessage({ name, email, message, subject }) {
  const { data } = await api.post('/api/portofolio/messages', {
    sender_name: name,
    sender_email: email,
    subject: subject || '',
    message,
  })
  return data.data
}

function Messages() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const data = await listPortofolioList("messages");
      setItems(data);
    } catch (loadError) {
      setError(getApiErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Hapus pesan ini?")) {
      return;
    }

    try {
      await deletePortofolioResource("messages", id);
      await loadItems();
    } catch (deleteError) {
      setError(getApiErrorMessage(deleteError));
    }
  }

  return (
    <div>
      <PageHeader
        title="Messages"
        description="Pesan masuk dari form kontak."
      />
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          {error ? (
            <div role="alert" className="alert alert-error text-sm">
              <span>{error}</span>
            </div>
          ) : null}
          {loading ? (
            <div className="grid min-h-40 place-items-center">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-base-content/60">Belum ada pesan.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Pengirim</th>
                    <th>Subjek</th>
                    <th>Pesan</th>
                    <th>Waktu</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="font-medium">{item.sender_name}</div>
                        <div className="text-xs text-base-content/60">
                          {item.sender_email}
                        </div>
                      </td>
                      <td>{item.subject || "-"}</td>
                      <td className="max-w-xs truncate">{item.message}</td>
                      <td className="whitespace-nowrap text-sm">
                        {item.created_at}
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => handleDelete(item.id)}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Messages;
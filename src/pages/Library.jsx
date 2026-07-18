import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { Trash2, LibraryBig } from "lucide-react";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import CircuitDivider from "../components/CircuitDivider";

export default function Library() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.isAnonymous) {
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "users", user.uid, "library"),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [user]);

  async function remove(id) {
    await deleteDoc(doc(db, "users", user.uid, "library", id));
  }

  return (
    <div className="max-w-2xl mx-auto p-5 md:p-8">
      <h1 className="font-[var(--font-display)] text-2xl font-semibold">Study Library</h1>
      <p className="text-sm text-[var(--color-muted)] mt-1">
        Explanations you've saved from the tutor, kept for revision later.
      </p>
      <CircuitDivider label="saved" />

      {user?.isAnonymous && (
        <p className="text-sm text-[var(--color-gold)]">
          Guest sessions can't save a library. Sign in with Google from Explain It to keep notes.
        </p>
      )}

      {!user?.isAnonymous && loading && (
        <p className="text-sm text-[var(--color-muted)]">Loading your library...</p>
      )}

      {!user?.isAnonymous && !loading && items.length === 0 && (
        <div className="flex flex-col items-center text-center py-16 text-[var(--color-muted)]">
          <LibraryBig size={28} className="mb-3 opacity-60" />
          <p className="text-sm">
            Nothing saved yet. Go to Explain It, ask something, and hit "Save to library."
          </p>
        </div>
      )}

      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-lg border"
            style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-[var(--color-blue)]">{item.question}</p>
              <button onClick={() => remove(item.id)} className="text-[var(--color-muted)] hover:text-[var(--color-danger)]">
                <Trash2 size={15} />
              </button>
            </div>
            <p className="text-sm whitespace-pre-wrap mt-2">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

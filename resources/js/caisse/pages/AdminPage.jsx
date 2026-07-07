import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { formatDate } from "../utils/transactions";

function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [payments, setPayments] = useState([]);
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [categoryForm, setCategoryForm] = useState({ name: "" });
  const [paymentForm, setPaymentForm] = useState({ name: "" });

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const email = localStorage.getItem("token");
      const adminHeaders = { "X-Admin-Email": email };

      const [profileResponse, usersResponse, categoriesResponse, paymentsResponse] =
        await Promise.all([
          axios.get("/api/admin/profile", { params: { email } }),
          axios.get("/api/admin/users", { headers: adminHeaders }),
          axios.get("/api/admin/categories", { headers: adminHeaders }),
          axios.get("/api/admin/payments", { headers: adminHeaders }),
        ]);

      setProfile(profileResponse.data.data ?? null);
      setUsers(usersResponse.data.data ?? []);
      setCategories(categoriesResponse.data.data ?? []);
      setPayments(paymentsResponse.data.data ?? []);
    } catch (requestError) {
      console.error(requestError);
      setError("Impossible de charger les donnees admin.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleUserSubmit = async (event) => {
    event.preventDefault();

    try {
      const email = localStorage.getItem("token");
      const response = await axios.post("/api/admin/users", userForm, {
        headers: { "X-Admin-Email": email },
      });
      const created = response.data.data;

      setUsers((current) => [created, ...current]);
      setUserForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (requestError) {
      console.error(requestError);
      alert("Impossible d'ajouter cet utilisateur.");
    }
  };

  const handleCategorySubmit = async (event) => {
    event.preventDefault();

    try {
      const email = localStorage.getItem("token");
      const response = await axios.post("/api/admin/categories", categoryForm, {
        headers: { "X-Admin-Email": email },
      });
      const created = response.data.data;

      setCategories((current) =>
        [...current, created].sort((a, b) => a.name.localeCompare(b.name, "fr"))
      );
      setCategoryForm({ name: "" });
    } catch (requestError) {
      console.error(requestError);
      alert("Impossible d'ajouter cette categorie.");
    }
  };

  const handlePaymentSubmit = async (event) => {
    event.preventDefault();

    try {
      const email = localStorage.getItem("token");
      const response = await axios.post("/api/admin/payments", paymentForm, {
        headers: { "X-Admin-Email": email },
      });
      const created = response.data.data;

      setPayments((current) =>
        [...current, created].sort((a, b) => a.name.localeCompare(b.name, "fr"))
      );
      setPaymentForm({ name: "" });
    } catch (requestError) {
      console.error(requestError);
      alert("Impossible d'ajouter ce mode de paiement.");
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-2xl font-bold text-[#102741] sm:text-3xl">
          Administration
        </h1>
        <p className="mt-2 text-sm text-[#5d738b] sm:text-base">
          Gere le profil admin, les utilisateurs, les categories et les
          paiements.
        </p>
      </section>

      {loading ? (
        <section className="rounded-2xl border border-[#d7e5f2] bg-white p-10 text-center text-sm font-semibold text-[#5d738b] shadow-sm">
          Chargement des donnees admin...
        </section>
      ) : null}

      {error ? (
        <section className="rounded-2xl border border-[#f1c8cf] bg-[#fff3f5] p-4 text-sm font-semibold text-[#9b2e42]">
          {error}
        </section>
      ) : null}

      {!loading && !error ? (
        <>
          <section className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-[#102741] sm:text-xl">
              Profil admin
            </h2>
            {profile ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#f4f8fc] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#5d738b]">
                    Nom
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#102741]">
                    {profile.name}
                  </p>
                </div>
                <div className="rounded-xl bg-[#f4f8fc] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#5d738b]">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#102741]">
                    {profile.email}
                  </p>
                </div>
                <div className="rounded-xl bg-[#f4f8fc] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#5d738b]">
                    Cree le
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#102741]">
                    {formatDate(profile.created_at)}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#5d738b]">Profil indisponible.</p>
            )}
          </section>

          <section className="grid gap-5 xl:grid-cols-3">
            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">Ajouter un utilisateur</h3>
              <form onSubmit={handleUserSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Nom complet"
                  value={userForm.name}
                  onChange={(event) =>
                    setUserForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#d2e1ef] px-3 py-2.5 text-sm text-[#102741] outline-none focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                  required
                />
                <input
                  type="email"
                  placeholder="email@entreprise.com"
                  value={userForm.email}
                  onChange={(event) =>
                    setUserForm((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#d2e1ef] px-3 py-2.5 text-sm text-[#102741] outline-none focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                  required
                />
                <input
                  type="password"
                  placeholder="Mot de passe"
                  value={userForm.password}
                  onChange={(event) =>
                    setUserForm((current) => ({
                      ...current,
                      password: event.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#d2e1ef] px-3 py-2.5 text-sm text-[#102741] outline-none focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                  required
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#1e4d7b] to-[#2f88bf] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Ajouter utilisateur
                </button>
              </form>
            </article>

            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">Ajouter une categorie</h3>
              <form onSubmit={handleCategorySubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Ex: marketing"
                  value={categoryForm.name}
                  onChange={(event) =>
                    setCategoryForm({
                      name: event.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#d2e1ef] px-3 py-2.5 text-sm text-[#102741] outline-none focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                  required
                />
                <button
                  type="submit"
                  className="w-full rounded-xl border border-[#d7e5f2] bg-[#f2f7fc] px-4 py-2.5 text-sm font-bold text-[#1e4d7b] hover:bg-[#e8f2fb]"
                >
                  Ajouter categorie
                </button>
              </form>
            </article>

            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">
                Ajouter mode de paiement
              </h3>
              <form onSubmit={handlePaymentSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Ex: virement"
                  value={paymentForm.name}
                  onChange={(event) =>
                    setPaymentForm({
                      name: event.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#d2e1ef] px-3 py-2.5 text-sm text-[#102741] outline-none focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                  required
                />
                <button
                  type="submit"
                  className="w-full rounded-xl border border-[#d7e5f2] bg-[#f2f7fc] px-4 py-2.5 text-sm font-bold text-[#1e4d7b] hover:bg-[#e8f2fb]"
                >
                  Ajouter paiement
                </button>
              </form>
            </article>
          </section>

          <section className="grid gap-5 xl:grid-cols-3">
            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">Utilisateurs</h3>
              <ul className="mt-4 space-y-2">
                {users.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[#e4eef7] bg-[#f9fcff] p-3"
                  >
                    <p className="text-sm font-semibold text-[#102741]">{item.name}</p>
                    <p className="text-xs text-[#5d738b]">{item.email}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">Categories</h3>
              <ul className="mt-4 space-y-2">
                {categories.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[#e4eef7] bg-[#f9fcff] p-3 text-sm font-semibold text-[#102741]"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#102741]">Paiements</h3>
              <ul className="mt-4 space-y-2">
                {payments.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[#e4eef7] bg-[#f9fcff] p-3 text-sm font-semibold text-[#102741]"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>
          </section>
        </>
      ) : null}
    </div>
  );
}

export default AdminPage;


import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const UNSPLASH_FINANCE_IMAGE =
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setErrorMessage("");

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await axios.get("/sanctum/csrf-cookie");
      const res = await axios.post("/api/login", form);
      const data = res.data;

      localStorage.setItem("token", data.user.email);

      navigate("/recettes");

    } catch (err) {
      console.error(err);
      setErrorMessage("Email ou mot de passe invalide.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-[#edf4fb]">
      <div className="grid min-h-screen w-full lg:grid-cols-[1.15fr_1fr]">
        <section className="relative min-h-[35vh] lg:min-h-screen">
          <img
            src={UNSPLASH_FINANCE_IMAGE}
            alt="Bureau de gestion financiere"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#102741]/35 to-[#102741]/85" />

          <div className="relative z-10 flex h-full max-w-2xl flex-col justify-end gap-3 p-6 text-white sm:p-8 lg:p-12">
            <img
              src="/logo_caisse.png"
              alt="Logo Caisse Manager"
              className="h-[4.5rem] w-[4.5rem] rounded-2xl bg-white/90 p-2 object-contain shadow-lg"
            />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#ffe4aa]">
              Caisse Manager
            </p>
            <h1 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-5xl">
              Pilotez vos recettes et charges avec une vue claire de votre
              activite.
            </h1>
            <p className="max-w-xl text-sm text-[#e9f3ff] sm:text-base">
              Une application simple pour suivre la performance de votre service
              ou de votre entreprise.
            </p>
            <p className="text-xs text-white/80">Image: Unsplash</p>
          </div>
        </section>

        <section className="relative flex items-stretch overflow-hidden bg-white px-5 py-8 sm:px-8 lg:px-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#2f88bf]/10 blur-3xl" />
          <div className="pointer-events-none absolute top-1/3 -left-16 h-48 w-48 rounded-full bg-[#f2b84b]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-10 h-60 w-60 rounded-full bg-[#1e4d7b]/8 blur-3xl" />

          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col justify-center">
            <div className="overflow-hidden rounded-[2rem] border border-[#dce8f3] bg-white shadow-[0_26px_60px_rgba(16,39,65,0.14)]">
              <div className="bg-gradient-to-r from-[#f5faff] to-[#ecf5ff] px-6 py-6 sm:px-8">
                <div className="flex items-center gap-4">
                  <div className="rounded-[1.75rem] bg-gradient-to-br from-[#eaf4ff] to-[#d6eafe] p-2.5 shadow-inner">
                    <img
                      src="/logo_caisse.png"
                      alt="Logo Caisse Manager"
                      className="h-24 w-24 rounded-2xl border border-[#d2e1ef] bg-white p-2.5 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d738b]">
                      Caisse Manager
                    </p>
                    <h2 className="text-2xl font-bold leading-tight text-[#102741] sm:text-3xl">
                      Connexion
                    </h2>
                    <p className="mt-1 text-sm text-[#5d738b]">
                      Espace recettes et charges
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
                <div className="grid grid-cols-2 gap-3">
                  <p className="rounded-xl border border-[#dce8f3] bg-[#f7fbff] px-3 py-2 text-xs font-semibold text-[#1e4d7b]">
                    Suivi des recettes
                  </p>
                  <p className="rounded-xl border border-[#dce8f3] bg-[#f7fbff] px-3 py-2 text-xs font-semibold text-[#1e4d7b]">
                    Controle des charges
                  </p>
                </div>

                <p className="text-sm text-[#5d738b] sm:text-base">
                  Connectez-vous pour piloter la performance financiere de
                  votre service ou entreprise.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                  <label htmlFor="email" className="text-sm font-semibold text-[#102741]">
                    Email professionnel
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="email@entreprise.com"
                    onChange={handleChange}
                    value={form.email}
                    autoComplete="email"
                    className="w-full rounded-xl border border-[#d2e1ef] bg-white px-4 py-3 text-sm text-[#102741] placeholder:text-[#8da1b8] outline-none transition focus:-translate-y-0.5 focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                    required
                  />

                  <label htmlFor="password" className="text-sm font-semibold text-[#102741]">
                    Mot de passe
                  </label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Votre mot de passe"
                    onChange={handleChange}
                    value={form.password}
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-[#d2e1ef] bg-white px-4 py-3 text-sm text-[#102741] placeholder:text-[#8da1b8] outline-none transition focus:-translate-y-0.5 focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
                    required
                  />

                  {errorMessage && (
                    <p className="text-sm font-semibold text-[#b23030]" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-2 rounded-xl bg-gradient-to-r from-[#1e4d7b] to-[#2f88bf] px-4 py-3.5 text-sm font-bold text-white shadow-[0_13px_28px_rgba(30,77,123,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(30,77,123,0.33)] disabled:cursor-not-allowed disabled:opacity-75 disabled:shadow-none"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Connexion..." : "Se connecter"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;

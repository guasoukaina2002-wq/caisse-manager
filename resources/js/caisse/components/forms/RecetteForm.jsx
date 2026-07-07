import { useEffect, useState } from "react";
import axios from "axios";
import { PAYMENT_METHODS, TRANSACTION_CATEGORIES } from "../../utils/transactions";

const API_ADD_RECCET = "/api/recettes";

const emptyForm = {
  description: "",
  montant: "",
  payement: "",
  category: "",
  date: "",
  type: "reccet",
};

function RecetteForm({ editData, setEditData, onSaved }) {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState(TRANSACTION_CATEGORIES);
  const [paymentOptions, setPaymentOptions] = useState(PAYMENT_METHODS);

  useEffect(() => {
    if (!editData) {
      setFormData(emptyForm);
      return;
    }

    setFormData({
      description: editData.description ?? "",
      montant: editData.montant ?? "",
      payement: editData.payement ?? "",
      category: editData.category ?? "",
      date: editData.date ?? "",
      type: "reccet",
    });
  }, [editData]);

  useEffect(() => {
    const loadMetadataOptions = async () => {
      try {
        const [categoriesResponse, paymentsResponse] = await Promise.all([
          axios.get("/api/admin/categories"),
          axios.get("/api/admin/payments"),
        ]);

        const categories = (categoriesResponse.data.data ?? [])
          .map((item) => item.name)
          .filter(Boolean);
        const payments = (paymentsResponse.data.data ?? [])
          .map((item) => item.name)
          .filter(Boolean);

        setCategoryOptions(
          Array.from(new Set([...TRANSACTION_CATEGORIES, ...categories]))
        );
        setPaymentOptions(Array.from(new Set([...PAYMENT_METHODS, ...payments])));
      } catch (requestError) {
        console.error(requestError);
      }
    };

    loadMetadataOptions();
  }, []);

  const handleChanged = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const clearForm = () => {
    setFormData(emptyForm);
    if (setEditData) setEditData(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      if (editData) {
        const editId = editData.id ?? editData._id;
        const response = await axios.post(`${API_ADD_RECCET}/${editId}`, {
          ...formData,
          _method: "PUT",
        });

        onSaved?.(response.data.data, "update");
        clearForm();
        return;
      }

      const response = await axios.post(API_ADD_RECCET, formData);
      onSaved?.(response.data.data, "create");
      setFormData(emptyForm);
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue pendant l'enregistrement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-[#102741]">
            {editData ? "Modifier la recette" : "Nouvelle recette"}
          </h3>
          <p className="text-sm text-[#5d738b]">
            Enregistrez les entrees liees a votre activite.
          </p>
        </div>
        {editData ? (
          <button
            type="button"
            onClick={clearForm}
            className="rounded-lg border border-[#d7e5f2] px-3 py-1.5 text-xs font-semibold text-[#1e4d7b] transition hover:bg-[#f2f7fc]"
          >
            Annuler
          </button>
        ) : null}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-[#102741]">Description</span>
        <textarea
          rows="4"
          name="description"
          placeholder="Ex: Paiement formation bureautique"
          value={formData.description}
          onChange={handleChanged}
          className="w-full rounded-xl border border-[#d2e1ef] bg-white px-3 py-2.5 text-sm text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
          required
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[#102741]">Montant (DH)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Ex: 4000"
            value={formData.montant}
            name="montant"
            onChange={handleChanged}
            className="w-full rounded-xl border border-[#d2e1ef] bg-white px-3 py-2.5 text-sm text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
            required
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[#102741]">Date</span>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChanged}
            className="w-full rounded-xl border border-[#d2e1ef] bg-white px-3 py-2.5 text-sm text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
            required
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[#102741]">Categorie</span>
          <select
            value={formData.category}
            name="category"
            onChange={handleChanged}
            className="w-full rounded-xl border border-[#d2e1ef] bg-white px-3 py-2.5 text-sm text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
            required
          >
            <option value="">Choisir une categorie</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[#102741]">Paiement</span>
          <select
            value={formData.payement}
            name="payement"
            onChange={handleChanged}
            className="w-full rounded-xl border border-[#d2e1ef] bg-white px-3 py-2.5 text-sm text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
            required
          >
            <option value="">Choisir le mode du paiement</option>
            {paymentOptions.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </label>
      </div>

      <input type="hidden" name="type" value={formData.type} />

      <button
        className="w-full rounded-xl bg-gradient-to-r from-[#1e4d7b] to-[#2f88bf] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(30,77,123,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_28px_rgba(30,77,123,0.3)] disabled:cursor-not-allowed disabled:opacity-70"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? "Enregistrement..."
          : editData
            ? "Mettre a jour"
            : "Ajouter la recette"}
      </button>
    </form>
  );
}

export default RecetteForm;

import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { HiMiniArrowTrendingUp } from "react-icons/hi2";
import { IoCalendarOutline, IoCashOutline } from "react-icons/io5";
import { LuScale } from "react-icons/lu";
import RecetteForm from "../components/forms/RecetteForm";
import Cards from "../components/section/Cards";
import StatCard from "../components/ui/StatCard";
import TransactionFilters from "../components/ui/TransactionFilters";
import TransactionsTable from "../components/ui/TransactionsTable";
import ViewSwitcher from "../components/ui/ViewSwitcher";
import {
  computeStats,
  filterTransactions,
  formatCurrency,
  formatDate,
  getUniqueValues,
  normalizeTransaction,
  sortByDateDesc,
} from "../utils/transactions";

const RECETTES_URL = "/api/recettes";

const defaultFilters = {
  search: "",
  category: "",
  payement: "",
};

function RecettesPage() {
  const [recettes, setRecettes] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState("cards");
  const [filters, setFilters] = useState(defaultFilters);

  const loadRecettes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(RECETTES_URL);
      const normalized = (response.data ?? []).map((item) =>
        normalizeTransaction(item, "reccet")
      );
      setRecettes(sortByDateDesc(normalized));
    } catch (requestError) {
      console.error(requestError);
      setError("Impossible de charger les recettes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecettes();
  }, [loadRecettes]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${RECETTES_URL}/${id}`);
      setRecettes((current) => current.filter((item) => item.id !== id));
      if (editData?.id === id) {
        setEditData(null);
      }
    } catch (requestError) {
      console.error(requestError);
      alert("Suppression impossible pour le moment.");
    }
  };

  const handleSaved = (savedRecord, mode) => {
    const normalized = normalizeTransaction(savedRecord, "reccet");

    setRecettes((current) => {
      if (mode === "update") {
        return sortByDateDesc(
          current.map((item) => (item.id === normalized.id ? normalized : item))
        );
      }

      return sortByDateDesc([normalized, ...current]);
    });
  };

  const handleFilterChange = (key, value) => {
    if (key === "reset") {
      setFilters(defaultFilters);
      return;
    }

    setFilters((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const filteredRecettes = useMemo(
    () => sortByDateDesc(filterTransactions(recettes, filters)),
    [recettes, filters]
  );

  const stats = useMemo(() => computeStats(recettes), [recettes]);

  const thisMonthTotal = useMemo(() => {
    const now = new Date();

    return recettes.reduce((sum, item) => {
      const parsed = new Date(item.date ?? 0);
      if (Number.isNaN(parsed.getTime())) return sum;

      if (
        parsed.getMonth() === now.getMonth() &&
        parsed.getFullYear() === now.getFullYear()
      ) {
        return sum + Number(item.montant ?? 0);
      }

      return sum;
    }, 0);
  }, [recettes]);

  const categoryOptions = useMemo(
    () => getUniqueValues(recettes, "category"),
    [recettes]
  );
  const paymentOptions = useMemo(
    () => getUniqueValues(recettes, "payement"),
    [recettes]
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h1 className="text-2xl font-bold text-[#102741] sm:text-3xl">Gestion des recettes</h1>
          <p className="mt-2 text-sm text-[#5d738b] sm:text-base">
            Suivez vos revenus avec une vue cartes ou tableau, recherche et filtres inclus.
          </p>
        </div>

        <ViewSwitcher view={view} onChange={setView} />
      </section>

      {error ? (
        <section className="rounded-2xl border border-[#f1c8cf] bg-[#fff3f5] p-4 text-sm font-semibold text-[#9b2e42]">
          {error}
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total recettes"
          value={formatCurrency(stats.total)}
          hint={`${stats.count} transactions`}
          tone="emerald"
          icon={<HiMiniArrowTrendingUp />}
        />
        <StatCard
          title="Moyenne"
          value={formatCurrency(stats.average)}
          hint="Par transaction"
          tone="blue"
          icon={<LuScale />}
        />
        <StatCard
          title="Ce mois"
          value={formatCurrency(thisMonthTotal)}
          hint="Recettes du mois courant"
          tone="blue"
          icon={<IoCalendarOutline />}
        />
        <StatCard
          title="Derniere recette"
          value={formatCurrency(stats.latestAmount)}
          hint={stats.latestDate ? formatDate(stats.latestDate) : "Aucune date"}
          tone="amber"
          icon={<IoCashOutline />}
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <aside className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm xl:sticky xl:top-24 xl:self-start">
          <RecetteForm
            editData={editData}
            setEditData={setEditData}
            onSaved={handleSaved}
          />
        </aside>

        <div className="space-y-4">
          <TransactionFilters
            filters={filters}
            onChange={handleFilterChange}
            categories={categoryOptions}
            payments={paymentOptions}
            searchPlaceholder="Rechercher une recette, categorie, paiement..."
          />

          {loading ? (
            <div className="rounded-2xl border border-[#d7e5f2] bg-white p-10 text-center text-sm font-semibold text-[#5d738b] shadow-sm">
              Chargement des recettes...
            </div>
          ) : view === "cards" ? (
            <Cards
              data={filteredRecettes}
              onEdit={setEditData}
              onDelete={handleDelete}
              emptyText="Aucune recette ne correspond aux filtres."
              showType
            />
          ) : (
            <TransactionsTable
              rows={filteredRecettes}
              onEdit={setEditData}
              onDelete={handleDelete}
              emptyText="Aucune recette ne correspond aux filtres."
            />
          )}
        </div>
      </section>
    </div>
  );
}

export default RecettesPage;

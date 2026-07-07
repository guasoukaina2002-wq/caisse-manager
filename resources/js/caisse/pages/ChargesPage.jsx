import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { HiMiniArrowTrendingDown } from "react-icons/hi2";
import { IoCalendarOutline, IoCashOutline } from "react-icons/io5";
import { LuScale } from "react-icons/lu";
import ChargeForm from "../components/forms/ChargeForm";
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

const CHARGES_URL = "/api/charges";

const defaultFilters = {
  search: "",
  category: "",
  payement: "",
};

function ChargesPage() {
  const [charges, setCharges] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState("cards");
  const [filters, setFilters] = useState(defaultFilters);

  const loadCharges = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(CHARGES_URL);
      const normalized = (response.data ?? []).map((item) =>
        normalizeTransaction(item, "charge")
      );
      setCharges(sortByDateDesc(normalized));
    } catch (requestError) {
      console.error(requestError);
      setError("Impossible de charger les charges.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCharges();
  }, [loadCharges]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${CHARGES_URL}/${id}`);
      setCharges((current) => current.filter((item) => item.id !== id));
      if (editData?.id === id) {
        setEditData(null);
      }
    } catch (requestError) {
      console.error(requestError);
      alert("Suppression impossible pour le moment.");
    }
  };

  const handleSaved = (savedRecord, mode) => {
    const normalized = normalizeTransaction(savedRecord, "charge");

    setCharges((current) => {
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

  const filteredCharges = useMemo(
    () => sortByDateDesc(filterTransactions(charges, filters)),
    [charges, filters]
  );

  const stats = useMemo(() => computeStats(charges), [charges]);

  const thisMonthTotal = useMemo(() => {
    const now = new Date();

    return charges.reduce((sum, item) => {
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
  }, [charges]);

  const categoryOptions = useMemo(
    () => getUniqueValues(charges, "category"),
    [charges]
  );
  const paymentOptions = useMemo(
    () => getUniqueValues(charges, "payement"),
    [charges]
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h1 className="text-2xl font-bold text-[#102741] sm:text-3xl">Gestion des charges</h1>
          <p className="mt-2 text-sm text-[#5d738b] sm:text-base">
            Controlez vos depenses avec recherche, filtres et affichage flexible.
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
          title="Total charges"
          value={formatCurrency(stats.total)}
          hint={`${stats.count} transactions`}
          tone="rose"
          icon={<HiMiniArrowTrendingDown />}
        />
        <StatCard
          title="Moyenne"
          value={formatCurrency(stats.average)}
          hint="Par transaction"
          tone="amber"
          icon={<LuScale />}
        />
        <StatCard
          title="Ce mois"
          value={formatCurrency(thisMonthTotal)}
          hint="Charges du mois courant"
          tone="rose"
          icon={<IoCalendarOutline />}
        />
        <StatCard
          title="Derniere charge"
          value={formatCurrency(stats.latestAmount)}
          hint={stats.latestDate ? formatDate(stats.latestDate) : "Aucune date"}
          tone="amber"
          icon={<IoCashOutline />}
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <aside className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm xl:sticky xl:top-24 xl:self-start">
          <ChargeForm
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
            searchPlaceholder="Rechercher une charge, categorie, paiement..."
          />

          {loading ? (
            <div className="rounded-2xl border border-[#d7e5f2] bg-white p-10 text-center text-sm font-semibold text-[#5d738b] shadow-sm">
              Chargement des charges...
            </div>
          ) : view === "cards" ? (
            <Cards
              data={filteredCharges}
              onEdit={setEditData}
              onDelete={handleDelete}
              emptyText="Aucune charge ne correspond aux filtres."
              showType
            />
          ) : (
            <TransactionsTable
              rows={filteredCharges}
              onEdit={setEditData}
              onDelete={handleDelete}
              emptyText="Aucune charge ne correspond aux filtres."
            />
          )}
        </div>
      </section>
    </div>
  );
}

export default ChargesPage;

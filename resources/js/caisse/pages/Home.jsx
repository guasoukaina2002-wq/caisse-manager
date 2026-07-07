import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { HiMiniArrowTrendingDown, HiMiniArrowTrendingUp } from "react-icons/hi2";
import { IoStatsChart } from "react-icons/io5";
import { MdOutlineBalance } from "react-icons/md";
import CategoryBreakdownChart from "../components/ui/CategoryBreakdownChart";
import MonthYearFilter from "../components/ui/MonthYearFilter";
import MonthlyComparisonChart from "../components/ui/MonthlyComparisonChart";
import StatCard from "../components/ui/StatCard";
import TransactionsTable from "../components/ui/TransactionsTable";
import {
  MONTH_OPTIONS,
  buildCategorySeries,
  buildMonthlySeries,
  computeStats,
  filterByMonthYear,
  formatCurrency,
  getCurrentMonthYear,
  getYearOptions,
  normalizeTransaction,
  sortByDateDesc,
  takeLatest,
} from "../utils/transactions";

const currentPeriod = getCurrentMonthYear();

function Home() {
  const [recettes, setRecettes] = useState([]);
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(currentPeriod.month);
  const [selectedYear, setSelectedYear] = useState(currentPeriod.year);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const [recettesResponse, chargesResponse] = await Promise.all([
          axios.get("/api/recettes"),
          axios.get("/api/charges"),
        ]);

        const normalizedRecettes = (recettesResponse.data ?? []).map((item) =>
          normalizeTransaction(item, "reccet")
        );
        const normalizedCharges = (chargesResponse.data ?? []).map((item) =>
          normalizeTransaction(item, "charge")
        );

        setRecettes(normalizedRecettes);
        setCharges(normalizedCharges);
      } catch (requestError) {
        console.error(requestError);
        setError("Impossible de charger les donnees du dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const yearOptions = useMemo(
    () => getYearOptions([...recettes, ...charges]),
    [recettes, charges]
  );

  const recettesOfPeriod = useMemo(
    () => filterByMonthYear(recettes, selectedMonth, selectedYear),
    [recettes, selectedMonth, selectedYear]
  );
  const chargesOfPeriod = useMemo(
    () => filterByMonthYear(charges, selectedMonth, selectedYear),
    [charges, selectedMonth, selectedYear]
  );

  const recetteStats = useMemo(() => computeStats(recettesOfPeriod), [recettesOfPeriod]);
  const chargeStats = useMemo(() => computeStats(chargesOfPeriod), [chargesOfPeriod]);

  const allTransactions = useMemo(
    () => sortByDateDesc([...recettesOfPeriod, ...chargesOfPeriod]),
    [recettesOfPeriod, chargesOfPeriod]
  );

  const latestRows = useMemo(() => takeLatest(allTransactions, 6), [allTransactions]);
  const balance = recetteStats.total - chargeStats.total;

  const anchorDate = useMemo(
    () => new Date(Number(selectedYear), Number(selectedMonth) - 1, 1),
    [selectedMonth, selectedYear]
  );

  const monthlyRecettes = useMemo(
    () => buildMonthlySeries(recettesOfPeriod, 6, anchorDate),
    [recettesOfPeriod, anchorDate]
  );
  const monthlyCharges = useMemo(
    () => buildMonthlySeries(chargesOfPeriod, 6, anchorDate),
    [chargesOfPeriod, anchorDate]
  );
  const categoriesSeries = useMemo(
    () => buildCategorySeries(allTransactions, 6),
    [allTransactions]
  );

  const monthLabel =
    MONTH_OPTIONS.find((option) => option.value === selectedMonth)?.label ?? "Mois";

  if (loading) {
    return (
      <section className="rounded-2xl border border-[#d7e5f2] bg-white p-10 text-center text-sm font-semibold text-[#5d738b] shadow-sm">
        Chargement du dashboard...
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h1 className="text-2xl font-bold text-[#102741] sm:text-3xl">Dashboard financier</h1>
          <p className="mt-2 text-sm text-[#5d738b] sm:text-base">
            Vue des recettes et charges pour {monthLabel} {selectedYear}.
          </p>
        </div>

        <MonthYearFilter
          month={selectedMonth}
          year={selectedYear}
          years={yearOptions}
          onMonthChange={setSelectedMonth}
          onYearChange={setSelectedYear}
        />
      </section>

      {error ? (
        <section className="rounded-2xl border border-[#f1c8cf] bg-[#fff3f5] p-4 text-sm font-semibold text-[#9b2e42]">
          {error}
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Recettes"
          value={formatCurrency(recetteStats.total)}
          hint={`${recetteStats.count} transactions`}
          tone="emerald"
          icon={<HiMiniArrowTrendingUp />}
        />
        <StatCard
          title="Charges"
          value={formatCurrency(chargeStats.total)}
          hint={`${chargeStats.count} transactions`}
          tone="rose"
          icon={<HiMiniArrowTrendingDown />}
        />
        <StatCard
          title="Solde net"
          value={formatCurrency(balance)}
          hint={balance >= 0 ? "Solde positif" : "Solde a surveiller"}
          tone={balance >= 0 ? "blue" : "amber"}
          icon={<MdOutlineBalance />}
        />
        <StatCard
          title="Ticket moyen"
          value={formatCurrency(recetteStats.average)}
          hint="Moyenne des recettes"
          tone="blue"
          icon={<IoStatsChart />}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <MonthlyComparisonChart
          recettesSeries={monthlyRecettes}
          chargesSeries={monthlyCharges}
          title="Recettes vs charges (periode selectionnee)"
        />
        <CategoryBreakdownChart
          rows={categoriesSeries}
          title="Top categories (periode selectionnee)"
        />
      </section>

      <section className="space-y-3 rounded-2xl border border-[#d7e5f2] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#102741] sm:text-xl">Dernieres operations</h2>
          <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold text-[#1e4d7b]">
            6 plus recentes
          </span>
        </div>

        <TransactionsTable
          rows={latestRows}
          showType
          emptyText="Aucune operation disponible pour cette periode."
        />
      </section>
    </div>
  );
}

export default Home;

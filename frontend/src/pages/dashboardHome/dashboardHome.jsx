import "./dashboardHome.scss";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "@/api/api.js";
import StatCard from "@/components/statCard/statCard.jsx";
import FeedbackBanner from "@/components/feedbackBanner/feedbackBanner.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { extractErrorMessage, formatCurrency, formatDateOnly } from "@/lib/formatters.js";

export default function DashboardHome() {
  const [transactions, setTransactions] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchOverviewData() {
    setLoading(true);
    setErrorMessage("");
    try {
      const [transactionsRes, tagsRes] = await Promise.all([
        api.get("/transactions"),
        api.get("/tags"),
      ]);
      setTransactions(transactionsRes.data || []);
      setTags(tagsRes.data || []);
    } catch (error) {
      setErrorMessage(
        extractErrorMessage(
          error,
          "Não foi possível carregar os dados da API. Verifique se a transactions_api está rodando.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOverviewData();
  }, []);

  const totalRevenue = transactions
    .filter((item) => item.type === "revenue")
    .reduce((sum, item) => sum + (Number(item.value) || 0), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + (Number(item.value) || 0), 0);

  const balance = totalRevenue - totalExpense;
  const tagMap = Object.fromEntries(tags.map((item) => [item.id, item]));

  const recentTransactions = [...transactions]
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
    .slice(0, 6);

  const tagTotalsMap = transactions.reduce((accumulator, item) => {
    const key = item.tagId;
    if (!accumulator[key]) {
      accumulator[key] = {
        tagId: key,
        name: tagMap[key]?.name || `Tag #${key}`,
        type: tagMap[key]?.type || item.type,
        total: 0,
        count: 0,
      };
    }
    accumulator[key].total += Number(item.value) || 0;
    accumulator[key].count += 1;
    return accumulator;
  }, {});

  const tagSummary = Object.values(tagTotalsMap)
    .sort((a, b) => b.total - a.total)
    .slice(0, 6);

  return (
    <section className="page_container dashboard_page">
      <div className="page_header">
        <div className="title_area">
          <h1>Visão Geral Financeira</h1>
          <p>Acompanhe receitas, despesas, saldo atual e distribuição por tags.</p>
        </div>
        <div className="header_actions">
          <Button variant="outline" onClick={fetchOverviewData} disabled={loading}>
            <i className="bi bi-arrow-clockwise"></i>
            <span>{loading ? "Atualizando..." : "Atualizar"}</span>
          </Button>
          <Button asChild>
            <Link to="/transactions">
              <i className="bi bi-plus-lg"></i>
              <span>Gerenciar Transações</span>
            </Link>
          </Button>
        </div>
      </div>

      <FeedbackBanner
        message={errorMessage}
        type="error"
        onClose={() => setErrorMessage("")}
      />

      <div className="stats_grid">
        <StatCard
          title="Saldo Atual"
          value={formatCurrency(balance)}
          icon="bi-wallet2"
          description="Receitas menos despesas"
          tone={balance >= 0 ? "positive" : "negative"}
        />
        <StatCard
          title="Total de Receitas"
          value={formatCurrency(totalRevenue)}
          icon="bi-arrow-up-circle"
          description="Entradas financeiras"
          tone="positive"
        />
        <StatCard
          title="Total de Despesas"
          value={formatCurrency(totalExpense)}
          icon="bi-arrow-down-circle"
          description="Saídas financeiras"
          tone="negative"
        />
        <StatCard
          title="Transações / Tags"
          value={`${transactions.length} / ${tags.length}`}
          icon="bi-tags"
          description="Lançamentos e categorias cadastradas"
        />
      </div>

      <div className="summary_grid">
        <Card>
          <CardHeader>
            <div className="summary_header">
              <div>
                <CardTitle>Últimas Transações</CardTitle>
                <CardDescription>Lançamentos mais recentes ordenados por data.</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/transactions">Ver todas</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="summary_list">
              {recentTransactions.length === 0 ? (
                <p className="empty_cell">Nenhuma transação cadastrada ainda.</p>
              ) : (
                recentTransactions.map((transaction) => {
                  const isRevenue = transaction.type === "revenue";
                  const tagName = tagMap[transaction.tagId]?.name || `Tag #${transaction.tagId}`;
                  return (
                    <div className="summary_item" key={transaction.id}>
                      <div className="item_info">
                        <strong>{transaction.name}</strong>
                        <span>
                          {tagName} • {formatDateOnly(transaction.date)}
                        </span>
                      </div>
                      <span
                        className={`amount_value ${isRevenue ? "is_revenue" : "is_expense"}`}
                      >
                        {isRevenue ? "+" : "-"} {formatCurrency(transaction.value)}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="summary_header">
              <div>
                <CardTitle>Resumo por Tag</CardTitle>
                <CardDescription>Totais acumulados nas tags mais utilizadas.</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/tags">Gerenciar</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="summary_list">
              {tagSummary.length === 0 ? (
                <p className="empty_cell">Os totais por tag aparecerão ao registrar transações.</p>
              ) : (
                tagSummary.map((item) => (
                  <div className="summary_item" key={item.tagId}>
                    <div className="item_info">
                      <strong>{item.name}</strong>
                      <span>{item.count} lançamento(s)</span>
                    </div>
                    <Badge variant={item.type === "revenue" ? "success" : "destructive"}>
                      {formatCurrency(item.total)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

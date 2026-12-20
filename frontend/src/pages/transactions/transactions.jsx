import "./transactions.scss";
import { useEffect, useState } from "react";
import api from "@/api/api.js";
import FeedbackBanner from "@/components/feedbackBanner/feedbackBanner.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  extractErrorMessage,
  formatCurrency,
  formatDateOnly,
  getTodayIsoDate,
} from "@/lib/formatters.js";

const INITIAL_FORM = {
  name: "",
  type: "expense",
  value: "",
  description: "",
  date: getTodayIsoDate(),
  tagId: "",
};

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [tags, setTags] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState({ message: "", type: "error" });

  async function fetchTransactionsData() {
    setLoading(true);
    try {
      const [transactionsRes, tagsRes] = await Promise.all([
        api.get("/transactions"),
        api.get("/tags"),
      ]);
      setTransactions(transactionsRes.data || []);
      setTags(tagsRes.data || []);
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao buscar transações."),
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTransactionsData();
  }, []);

  function getFirstTagIdByType(type) {
    const match = tags.find((tag) => tag.type === type);
    return match ? String(match.id) : tags[0] ? String(tags[0].id) : "";
  }

  function openCreateDialog() {
    const defaultType = "expense";
    setEditingId(null);
    setFormData({
      ...INITIAL_FORM,
      type: defaultType,
      date: getTodayIsoDate(),
      tagId: getFirstTagIdByType(defaultType),
    });
    setDialogOpen(true);
  }

  function openEditDialog(transaction) {
    setEditingId(transaction.id);
    setFormData({
      name: transaction.name || "",
      type: transaction.type || "expense",
      value: String(transaction.value ?? ""),
      description: transaction.description || "",
      date: String(transaction.date || getTodayIsoDate()).slice(0, 10),
      tagId: String(transaction.tagId ?? ""),
    });
    setDialogOpen(true);
  }

  function handleTypeChange(nextType) {
    const currentTag = tags.find((tag) => String(tag.id) === formData.tagId);
    const nextTagId =
      currentTag && currentTag.type === nextType
        ? formData.tagId
        : getFirstTagIdByType(nextType);

    setFormData({
      ...formData,
      type: nextType,
      tagId: nextTagId,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!formData.tagId) {
      setFeedback({
        message: "Selecione uma tag antes de salvar a transação.",
        type: "error",
      });
      return;
    }

    setSaving(true);
    const payload = {
      name: formData.name,
      type: formData.type,
      value: Number(formData.value),
      description: formData.description,
      date: formData.date,
      tagId: Number(formData.tagId),
    };

    try {
      if (editingId) {
        await api.put(`/transactions/${editingId}`, payload);
        setFeedback({ message: "Transação atualizada com sucesso.", type: "success" });
      } else {
        await api.post("/transactions", payload);
        setFeedback({ message: "Transação criada com sucesso.", type: "success" });
      }
      setDialogOpen(false);
      await fetchTransactionsData();
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao salvar transação."),
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(transaction) {
    const confirmed = window.confirm(`Deseja excluir a transação "${transaction.name}"?`);
    if (!confirmed) return;

    try {
      await api.delete(`/transactions/${transaction.id}`);
      setFeedback({ message: "Transação removida com sucesso.", type: "success" });
      await fetchTransactionsData();
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao excluir transação."),
        type: "error",
      });
    }
  }

  const tagMap = Object.fromEntries(tags.map((item) => [item.id, item]));
  const matchingFormTags = tags.filter((tag) => tag.type === formData.type);
  const availableFormTags = matchingFormTags.length > 0 ? matchingFormTags : tags;

  const filteredTransactions = transactions.filter((item) => {
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      item.name?.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query);
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    const matchesTag = tagFilter === "all" || String(item.tagId) === tagFilter;

    return matchesSearch && matchesType && matchesTag;
  });

  return (
    <section className="page_container transactions_page">
      <div className="page_header">
        <div className="title_area">
          <h1>Transações</h1>
          <p>Adicione, edite, filtre e remova receitas e despesas da API.</p>
        </div>
        <div className="header_actions">
          <Button onClick={openCreateDialog}>
            <i className="bi bi-plus-lg"></i>
            <span>Nova Transação</span>
          </Button>
        </div>
      </div>

      <FeedbackBanner
        message={feedback.message}
        type={feedback.type}
        onClose={() => setFeedback({ message: "", type: "error" })}
      />

      <div className="filters_bar">
        <div className="search_box">
          <Input
            placeholder="Buscar por nome ou descrição..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter_controls">
          <Tabs value={typeFilter} onValueChange={setTypeFilter}>
            <TabsList>
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="revenue">Receitas</TabsTrigger>
              <TabsTrigger value="expense">Despesas</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="select_filter">
            <Select value={tagFilter} onValueChange={setTagFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as tags</SelectItem>
                {tags.map((tag) => (
                  <SelectItem key={tag.id} value={String(tag.id)}>
                    {tag.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <span className="count_badge">{filteredTransactions.length} registro(s)</span>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Tag</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="empty_cell">
                    Carregando transações...
                  </TableCell>
                </TableRow>
              ) : filteredTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="empty_cell">
                    Nenhuma transação encontrada.
                  </TableCell>
                </TableRow>
              ) : (
                filteredTransactions.map((transaction) => {
                  const isRevenue = transaction.type === "revenue";
                  const tag = tagMap[transaction.tagId];
                  return (
                    <TableRow key={transaction.id}>
                      <TableCell>{formatDateOnly(transaction.date)}</TableCell>
                      <TableCell className="font-medium">{transaction.name}</TableCell>
                      <TableCell>
                        <Badge variant={isRevenue ? "success" : "destructive"}>
                          {isRevenue ? "Receita" : "Despesa"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {tag ? tag.name : `Tag #${transaction.tagId}`}
                        </Badge>
                      </TableCell>
                      <TableCell>{transaction.description || "-"}</TableCell>
                      <TableCell>
                        <span
                          className={`value_cell ${isRevenue ? "is_revenue" : "is_expense"}`}
                        >
                          {isRevenue ? "+" : "-"} {formatCurrency(transaction.value)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="table_actions">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(transaction)}
                          >
                            <i className="bi bi-pencil"></i>
                            <span>Editar</span>
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(transaction)}
                          >
                            <i className="bi bi-trash"></i>
                            <span>Excluir</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar Transação" : "Nova Transação"}</DialogTitle>
            <DialogDescription>Preencha os dados do lançamento financeiro.</DialogDescription>
          </DialogHeader>

          <form className="form_fields" onSubmit={handleSubmit}>
            <div className="field_group">
              <Label htmlFor="transaction_name">Nome</Label>
              <Input
                id="transaction_name"
                required
                placeholder="Ex.: Salário mensal / Supermercado"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
              />
            </div>

            <div className="field_row">
              <div className="field_group">
                <Label>Tipo</Label>
                <Select value={formData.type} onValueChange={handleTypeChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revenue">Receita</SelectItem>
                    <SelectItem value="expense">Despesa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="field_group">
                <Label>Tag</Label>
                <Select
                  value={formData.tagId}
                  onValueChange={(value) => setFormData({ ...formData, tagId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma tag" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableFormTags.map((tag) => (
                      <SelectItem key={tag.id} value={String(tag.id)}>
                        {tag.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="field_row">
              <div className="field_group">
                <Label htmlFor="transaction_value">Valor (R$)</Label>
                <Input
                  id="transaction_value"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  placeholder="0.00"
                  value={formData.value}
                  onChange={(event) => setFormData({ ...formData, value: event.target.value })}
                />
              </div>

              <div className="field_group">
                <Label htmlFor="transaction_date">Data</Label>
                <Input
                  id="transaction_date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(event) => setFormData({ ...formData, date: event.target.value })}
                />
              </div>
            </div>

            <div className="field_group">
              <Label htmlFor="transaction_description">Descrição</Label>
              <Textarea
                id="transaction_description"
                placeholder="Observação opcional sobre o lançamento"
                value={formData.description}
                onChange={(event) =>
                  setFormData({ ...formData, description: event.target.value })
                }
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving || tags.length === 0}>
                {saving ? "Salvando..." : editingId ? "Salvar Alterações" : "Criar Transação"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}

import "./tags.scss";
import { useEffect, useState } from "react";
import api from "@/api/api.js";
import FeedbackBanner from "@/components/feedbackBanner/feedbackBanner.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { extractErrorMessage } from "@/lib/formatters.js";

const INITIAL_FORM = {
  name: "",
  type: "expense",
};

export default function Tags() {
  const [tags, setTags] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState({ message: "", type: "error" });

  async function fetchTags() {
    setLoading(true);
    try {
      const response = await api.get("/tags");
      setTags(response.data || []);
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao buscar tags."),
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTags();
  }, []);

  function openCreateDialog() {
    setFormData(INITIAL_FORM);
    setDialogOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await api.post("/tags", formData);
      setFeedback({ message: "Tag criada com sucesso.", type: "success" });
      setDialogOpen(false);
      await fetchTags();
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao criar tag. Verifique se o nome já existe."),
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(tag) {
    if (tag.isDefault) return;
    const confirmed = window.confirm(`Deseja excluir a tag "${tag.name}"?`);
    if (!confirmed) return;

    try {
      await api.delete(`/tags/${tag.id}`);
      setFeedback({ message: "Tag removida com sucesso.", type: "success" });
      await fetchTags();
    } catch (error) {
      setFeedback({
        message: extractErrorMessage(error, "Erro ao excluir tag."),
        type: "error",
      });
    }
  }

  const filteredTags = tags.filter((item) => {
    const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <section className="page_container tags_page">
      <div className="page_header">
        <div className="title_area">
          <h1>Tags</h1>
          <p>Gerencie as categorias usadas para classificar receitas e despesas.</p>
        </div>
        <div className="header_actions">
          <Button onClick={openCreateDialog}>
            <i className="bi bi-plus-lg"></i>
            <span>Nova Tag</span>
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
            placeholder="Buscar tag pelo nome..."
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

          <span className="count_badge">{filteredTags.length} tag(s)</span>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Origem</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="empty_cell">
                    Carregando tags...
                  </TableCell>
                </TableRow>
              ) : filteredTags.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="empty_cell">
                    Nenhuma tag encontrada.
                  </TableCell>
                </TableRow>
              ) : (
                filteredTags.map((tag) => (
                  <TableRow key={tag.id}>
                    <TableCell>#{tag.id}</TableCell>
                    <TableCell className="font-medium">{tag.name}</TableCell>
                    <TableCell>
                      <Badge variant={tag.type === "revenue" ? "success" : "destructive"}>
                        {tag.type === "revenue" ? "Receita" : "Despesa"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={tag.isDefault ? "secondary" : "outline"}>
                        {tag.isDefault ? "Padrão" : "Personalizada"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="table_actions">
                        {tag.isDefault ? (
                          <span className="protected_label">Protegida pelo sistema</span>
                        ) : (
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(tag)}
                          >
                            <i className="bi bi-trash"></i>
                            <span>Excluir</span>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova Tag</DialogTitle>
            <DialogDescription>Crie uma tag personalizada para organizar suas transações.</DialogDescription>
          </DialogHeader>

          <form className="form_fields" onSubmit={handleSubmit}>
            <div className="field_group">
              <Label htmlFor="tag_name">Nome da tag</Label>
              <Input
                id="tag_name"
                required
                placeholder="Ex.: Educação"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
              />
            </div>

            <div className="field_group">
              <Label>Tipo</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Receita</SelectItem>
                  <SelectItem value="expense">Despesa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Salvando..." : "Criar Tag"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}

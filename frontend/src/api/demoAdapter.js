const STORAGE_KEY = "transactions_api_demo_db_v1";

const INITIAL_DEMO_DATA = {
  tags: [
    { id: 1, name: "Paygrade", type: "revenue", isDefault: true },
    { id: 2, name: "Freelance", type: "revenue", isDefault: true },
    { id: 3, name: "Investments", type: "revenue", isDefault: true },
    { id: 4, name: "Sales", type: "revenue", isDefault: true },
    { id: 5, name: "Others", type: "revenue", isDefault: true },
    { id: 6, name: "Food", type: "expense", isDefault: true },
    { id: 7, name: "Transport", type: "expense", isDefault: true },
    { id: 8, name: "Leisure", type: "expense", isDefault: true },
    { id: 9, name: "Health", type: "expense", isDefault: true },
    { id: 10, name: "Home", type: "expense", isDefault: true },
    { id: 11, name: "Educação", type: "expense", isDefault: false },
  ],
  transactions: [
    {
      id: 1,
      name: "Salário mensal",
      type: "revenue",
      value: 5800.0,
      description: "Pagamento referente ao mês atual",
      date: "2026-12-05",
      tagId: 1,
    },
    {
      id: 2,
      name: "Projeto freelance landing page",
      type: "revenue",
      value: 1450.0,
      description: "Entrega de interface responsiva em React",
      date: "2026-12-10",
      tagId: 2,
    },
    {
      id: 3,
      name: "Dividendos mensais",
      type: "revenue",
      value: 320.5,
      description: "Rendimento da carteira de fundos",
      date: "2026-12-15",
      tagId: 3,
    },
    {
      id: 4,
      name: "Aluguel e condomínio",
      type: "expense",
      value: 1650.0,
      description: "Despesa fixa residencial",
      date: "2026-12-06",
      tagId: 10,
    },
    {
      id: 5,
      name: "Supermercado semanal",
      type: "expense",
      value: 485.9,
      description: "Compras de alimentos e itens de casa",
      date: "2026-12-08",
      tagId: 6,
    },
    {
      id: 6,
      name: "Combustível e transporte",
      type: "expense",
      value: 260.0,
      description: "Abastecimento e deslocamentos urbanos",
      date: "2026-12-11",
      tagId: 7,
    },
    {
      id: 7,
      name: "Plano de saúde e farmácia",
      type: "expense",
      value: 390.0,
      description: "Mensalidade e medicamentos",
      date: "2026-12-14",
      tagId: 9,
    },
    {
      id: 8,
      name: "Curso de arquitetura backend",
      type: "expense",
      value: 199.0,
      description: "Assinatura mensal da plataforma de estudos",
      date: "2026-12-17",
      tagId: 11,
    },
    {
      id: 9,
      name: "Jantar e cinema",
      type: "expense",
      value: 175.0,
      description: "Lazer de fim de semana",
      date: "2026-12-19",
      tagId: 8,
    },
  ],
};

function loadDemoDb() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    return structuredClone(INITIAL_DEMO_DATA);
  }
  const initial = structuredClone(INITIAL_DEMO_DATA);
  saveDemoDb(initial);
  return initial;
}

function saveDemoDb(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function resetDemoData() {
  const initial = structuredClone(INITIAL_DEMO_DATA);
  saveDemoDb(initial);
}

function nextId(list) {
  return list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

function parseBody(rawData) {
  if (!rawData) return {};
  if (typeof rawData === "string") {
    try {
      return JSON.parse(rawData);
    } catch {
      return {};
    }
  }
  return rawData;
}

function buildResponse(config, status, data) {
  return {
    data,
    status,
    statusText: status >= 200 && status < 300 ? "OK" : "Error",
    headers: {},
    config,
  };
}

export async function demoAdapter(config) {
  const method = (config.method || "get").toLowerCase();
  const cleanUrl = (config.url || "").split("?")[0];
  const segments = cleanUrl.split("/").filter(Boolean);
  const resource = segments[0];
  const itemId = segments[1] ? Number(segments[1]) : null;
  const db = loadDemoDb();
  const body = parseBody(config.data);

  if (resource === "tags") {
    if (method === "get") {
      return buildResponse(config, 200, db.tags);
    }
    if (method === "post") {
      const duplicate = db.tags.some(
        (tag) => tag.name.toLowerCase() === String(body.name || "").trim().toLowerCase(),
      );
      if (duplicate) {
        return Promise.reject({
          response: buildResponse(config, 400, { message: "Já existe uma tag com este nome." }),
        });
      }
      const created = {
        id: nextId(db.tags),
        name: body.name,
        type: body.type,
        isDefault: false,
      };
      db.tags = [...db.tags, created];
      saveDemoDb(db);
      return buildResponse(config, 201, created);
    }
    if (method === "delete" && itemId !== null) {
      const target = db.tags.find((tag) => Number(tag.id) === itemId);
      if (!target) {
        return Promise.reject({
          response: buildResponse(config, 404, { message: "Tag não encontrada" }),
        });
      }
      if (target.isDefault) {
        return Promise.reject({
          response: buildResponse(config, 403, { message: "Tags padrão não podem ser excluídas" }),
        });
      }
      db.tags = db.tags.filter((tag) => Number(tag.id) !== itemId);
      saveDemoDb(db);
      return buildResponse(config, 200, { message: `Tag ${itemId} removida com sucesso` });
    }
  }

  if (resource === "transactions") {
    if (method === "get") {
      return buildResponse(config, 200, db.transactions);
    }
    if (method === "post") {
      const created = { id: nextId(db.transactions), ...body };
      db.transactions = [...db.transactions, created];
      saveDemoDb(db);
      return buildResponse(config, 201, created);
    }
    if (method === "put" && itemId !== null) {
      const index = db.transactions.findIndex((item) => Number(item.id) === itemId);
      if (index === -1) {
        return Promise.reject({
          response: buildResponse(config, 404, { message: "Transação não encontrada" }),
        });
      }
      db.transactions[index] = { ...db.transactions[index], ...body, id: itemId };
      saveDemoDb(db);
      return buildResponse(config, 200, { message: `Transação ${itemId} atualizada com sucesso` });
    }
    if (method === "delete" && itemId !== null) {
      const exists = db.transactions.some((item) => Number(item.id) === itemId);
      if (!exists) {
        return Promise.reject({
          response: buildResponse(config, 404, { message: "Transação não encontrada" }),
        });
      }
      db.transactions = db.transactions.filter((item) => Number(item.id) !== itemId);
      saveDemoDb(db);
      return buildResponse(config, 200, { message: `Transação ${itemId} removida com sucesso` });
    }
  }

  return Promise.reject({
    response: buildResponse(config, 404, { message: "Recurso não encontrado" }),
  });
}

import { OpenAI } from "openai";
import { env } from "../config/env";
import { logger } from "../config/logger";
import { ValidationError } from "../types";

// Gemini expõe um endpoint compatível com a API da OpenAI,
// então reaproveitamos o SDK "openai" apenas trocando a baseURL.
const gemini = new OpenAI({
  apiKey: env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export const CATEGORIES = [
  "Salario",
  "Alimentação",
  "Transporte",
  "Habitação",
  "Utilidades",
  "Lazer",
  "Saúde",
  "Educação",
  "Shopping",
  "Outro",
] as const;

export const aiService = {
  async categorizeTransaction(description: string): Promise<string> {
    if (!description || description.trim().length === 0) {
      throw new ValidationError("Descrição não pode estar vazia");
    }

    if (!env.GEMINI_API_KEY) {
      logger.warn("Gemini API key não configurada, usando categoria padrão");
      return "Outro";
    }

    try {
      const prompt = `Você é um assistente financeiro que categoriza transações.

Dado a descrição de uma transação, retorne APENAS uma das seguintes categorias:
${CATEGORIES.join(", ")}

Descrição: "${description}"

Responda com APENAS a categoria, nada mais.`;

      const response = await gemini.chat.completions.create({
        model: env.GEMINI_MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 50,
        // Desliga o "thinking" do Gemini 2.5 (não tipado no SDK da OpenAI)
        reasoning_effort: "none",
      } as unknown as OpenAI.Chat.ChatCompletionCreateParamsNonStreaming);

      const category = response.choices[0]?.message?.content?.trim() || "Outro";

      // Validar se a resposta é uma categoria válida
      if (!(CATEGORIES as readonly string[]).includes(category)) {
        return "Outro";
      }

      return category;
    } catch (error) {
      logger.error(`Erro ao categorizar transação: ${error}`);
      return "Outro";
    }
  },

  async generateInsights(transactions: any[]): Promise<string[]> {
    if (transactions.length === 0) {
      return ["Nenhuma transação registrada ainda"];
    }

    if (!env.GEMINI_API_KEY) {
      return [];
    }

    try {
      const expenses = transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);
      const income = transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

      const categoryTotals = transactions.reduce<
        { category: string; amount: number }[]
      >((acc, t) => {
        const existing = acc.find((x) => x.category === t.category);
        if (existing) existing.amount += t.amount;
        else acc.push({ category: t.category, amount: t.amount });
        return acc;
      }, []);

      const balance = income - expenses;

      const prompt = `Você é um consultor financeiro pessoal. Analise o perfil financeiro abaixo e gere de 2 a 4 insights breves e acionáveis em português.

Receitas: R$ ${income.toFixed(2)}
Despesas: R$ ${expenses.toFixed(2)}
Saldo disponível: R$ ${balance.toFixed(2)}
Total de transações: ${transactions.length}

Gastos por categoria:
${categoryTotals.map((c) => `- ${c.category}: R$ ${c.amount.toFixed(2)}`).join("\n")}

Regras:
- Inclua PELO MENOS UMA sugestão concreta de investimento, baseada no saldo disponível e no padrão de gastos.
- Se o saldo disponível for positivo, sugira para onde direcionar esse valor (ex: reserva de emergência, Tesouro Selic, CDB, fundos de renda fixa), com valores ou percentuais aproximados.
- Se o saldo for negativo ou muito baixo, priorize alertas sobre os gastos e oriente a formar uma reserva antes de pensar em investir.
- Fale de categorias gerais de investimento, nunca de produtos ou corretoras específicas.
- Seja direto e use valores em reais quando fizer sentido.

Retorne APENAS os insights, um por linha, começando com um emoji apropriado (💡 para sugestão de investimento, ⚠️ para alerta de gastos, ✅ para elogio/sucesso).`;

      const response = await gemini.chat.completions.create({
        model: env.GEMINI_MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 400,
        // Desliga o "thinking" do Gemini 2.5 (não tipado no SDK da OpenAI)
        reasoning_effort: "none",
      } as unknown as OpenAI.Chat.ChatCompletionCreateParamsNonStreaming);

      const content = response.choices[0]?.message?.content || "";
      return content
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .slice(0, 4);
    } catch (error) {
      logger.error(`Erro ao gerar insights: ${error}`);
      return [];
    }
  },
};

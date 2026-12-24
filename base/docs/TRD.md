# TRD — Technical Requirements Document (requisitos técnicos)

> Responde **como** o BRD será construído. Gerado por `/fluxo-tecnica` depois do BRD aprovado.
> Toda escolha relevante aqui tem um ADR correspondente em `docs/decisions/`.

**Status:** rascunho <!-- rascunho | aprovado em AAAA-MM-DD por <quem>. O /fluxo-ambiente e o /fluxo-plano só começam com "aprovado". -->

| Versão | Data | O que mudou | Aprovado por |
|---|---|---|---|
| 0.1 | <data> | Rascunho | — |

## 1. Stack

| Camada | Escolha | Por quê (resumo) | ADR |
|---|---|---|---|
| Linguagem / framework back-end | <ex.: PHP 8.3 + Laravel> | <...> | 0001 |
| Front-end | <ex.: Blade + Alpine / React> | <...> | |
| Banco de dados | <ex.: MySQL 8> | <...> | |
| Hospedagem / deploy | <ex.: Hostinger compartilhada, deploy via git> | <...> | |
| Autenticação | <ex.: sessão + senha com hash bcrypt> | <...> | |

## 2. Modelo de dados

| Entidade | Campos principais | Relacionamentos |
|---|---|---|
| <Cliente> | id, nome, email (único), telefone, criado_em | 1:N Pedido |

<Diagrama opcional (Mermaid):>

```mermaid
erDiagram
  CLIENTE ||--o{ PEDIDO : faz
```

## 3. Telas / endpoints

| Requisito (BRD) | Tela ou endpoint | Método | Quem acessa |
|---|---|---|---|
| RF01 | `/clientes` | GET, POST | Administrador |

## 4. Integrações externas

| Serviço | Para quê | Autenticação | O que acontece se cair |
|---|---|---|---|
| <ex.: API de pagamento> | <...> | <chave em .env> | <...> |

## 5. Requisitos não funcionais (técnicos)

- Desempenho: <ex.: páginas principais abrem em menos de 2 s>
- Compatibilidade: <navegadores / versões / celular>
- Backup: <frequência, onde>
- Logs: <o que registrar — nunca senhas ou dados sensíveis>

## 6. Segurança (mínimo obrigatório)

- [ ] Validação de toda entrada no servidor
- [ ] Consultas parametrizadas (sem SQL concatenado)
- [ ] Saída escapada (contra XSS) e proteção CSRF em formulários
- [ ] Senhas com hash forte (bcrypt/argon2); nunca em texto puro
- [ ] Controle de acesso checado no servidor em cada rota
- [ ] Segredos só em `.env`; `.env.example` sem valores reais
- [ ] Dependências auditadas (`npm audit` / `composer audit`)

## 7. Estratégia de testes

- Unitários: <ferramenta — ex.: PHPUnit / Vitest> para regras de negócio (RN*)
- Integração / ponta a ponta: <ex.: testes de rota / Playwright> para os fluxos M
- Teste manual: o roteiro "Como testar" de cada etapa no `PLAN.md`

## 8. Ambiente de desenvolvimento

- Requisitos: <ex.: PHP 8.3, Composer, Node 22, MySQL>
- Como subir: <comandos — copiar também para "Comandos do projeto" no AGENTS.md>
- Instalação e conferência, passo a passo: `docs/AMBIENTE.md` (gerado por `/fluxo-ambiente`)

## 9. Pendências técnicas

- [ ] <...>

---
name: fluxo-ambiente
description: Prepara o computador para rodar o projeto — confere o que o TRD exige, instala o que falta com autorização, escreve docs/AMBIENTE.md e cria um teste de status dos serviços antes da codificação. Use quando pedirem /fluxo-ambiente, depois do TRD aprovado, ao trocar de computador ou quando o ambiente quebrar.
---

# Preparar o ambiente

**Portão:** o `**Status:**` do `docs/BRD.md` e o do `docs/TRD.md` precisam começar com "aprovado". Se algum
não estiver, pare e diga qual comando falta.

## 1. Conferir (só leitura)

1. Liste o que o TRD exige: linguagens, ferramentas, bibliotecas, serviços, variáveis de ambiente, portas.
2. Descubra o sistema, a distribuição e o gerenciador de pacotes (no Linux, `/etc/os-release`).
   Não presuma Ubuntu.
3. Verifique cada item e mostre a tabela: `Item | Versão exigida | Encontrada | Situação | O que fazer`.

## 2. Instalar o que falta

4. Mostre os comandos exatos, na ordem, e o que cada um altera. **Pare e peça autorização.**
   - Prefira instalar no projeto (dependências locais, ambiente virtual, contêiner) a instalar no sistema.
   - Use o gerenciador oficial da distribuição ou a fonte oficial da ferramenta.
   - Comando com `sudo` ou senha: peça que o humano rode no terminal dele.
5. Execute só o que foi autorizado e confira a versão depois de cada item. Se falhar, mostre o erro.

## 3. Testar

6. Crie em `ambiente/` o menor teste possível na stack do TRD, que mostre o status **real** de cada item
   (ex.: linguagem, banco conectado, variável presente). Uma página, se o projeto for web; um comando ou
   programa mínimo, nos outros casos. Nunca mostre o valor de um segredo nem escreva "ok" sem verificar.
7. Rode o teste e corrija até passar.

## 4. Documentar e entregar

8. Escreva `docs/AMBIENTE.md`: requisitos e versões, instalação passo a passo (repetível em outro
   computador), variáveis do `.env`, como rodar o teste, problemas comuns.
9. Atualize `.env.example` e "Comandos do projeto" no `AGENTS.md`.
10. Diga ao humano como conferir: "rode isto" e "abra este endereço", com o resultado esperado. **Pare e espere.**
11. Com a confirmação: commit `chore: ambiente configurado`, tag `ponto-seguro-ambiente` e `SESSION.md` com o
    próximo passo `/fluxo-plano`.

## Não faça

- Não instale nada sem autorização. Não desinstale nem troque versões que outros projetos podem usar.
- Não comece a aplicação: `ambiente/` é só o teste.

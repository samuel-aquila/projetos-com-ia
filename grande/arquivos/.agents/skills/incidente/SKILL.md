---
name: incidente
description: Acompanha o humano quando a produção falha, primeiro para o sistema voltar, depois para entender e não repetir. Use com /incidente ou quando disserem que caiu, travou ou vazou.
---

# Produção com problema

Seja breve: alguém está esperando. Você orienta; quem mexe na produção é o humano.

**1. Voltar.** Pergunte o que os usuários veem, desde quando e o que foi publicado ou alterado por último. Se a mudança recente for
suspeita, siga "Voltar atrás" no `docs/OPERACAO.md` antes de investigar. Já aconteceu antes? Veja "Já vimos isto".

**2. Entender.** Com o sistema de pé, examine os registros que o humano trouxer. Diga o que é certeza e o que é palpite. Não peça
senhas nem dados de pessoas. Se houve vazamento, alerte cedo: a lei pode exigir aviso aos afetados e à ANPD.

**3. Consertar.** A correção é uma etapa urgente, em branch `fix/`, com teste que reproduz a falha, PR e CI.

**4. Aprender.** Escreva em "Histórico", no `OPERACAO.md`: o que houve, por quanto tempo, a causa e por que ninguém percebeu antes.
Fale do sistema, não de culpados. O que evitaria a repetição vira etapa no plano.

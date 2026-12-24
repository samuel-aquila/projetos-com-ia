# Contratos entre módulos

Escritos no `/fluxo-tecnica`, **antes** do código. Use o formato adequado ao projeto:

- API HTTP: `openapi.yaml` (OpenAPI 3)
- Eventos e filas: `asyncapi.yaml`
- Outros (serial, MQTT, biblioteca): um `.md` com mensagens, campos, tipos e erros

Quem muda a comunicação atualiza o contrato no mesmo PR. Mudança incompatível exige ADR e nova versão.

# Desafio Técnico QA - NestJS

Este repositório é um ponto de partida para entrevista técnica de QA.

## Contexto

O endpoint abaixo já está **implementado** e sugere cidades da Bahia:

`GET /v1/cities/:search?limit=10`

Resposta esperada:

```json
["Salvador", "Santo Antônio de Jesus", "Simões Filho"]
```

## Objetivo

Validar se a implementação atual respeita as regras de negócio abaixo, através de:

- Testes automatizados (unitários e e2e)
- Um relatório de conformidade indicando o que está de acordo e o que não está

## Regras de Negócio

- Filtrar cidades cujo nome contenha o texto pesquisado (busca parcial).
- Ignorar maiúsculas/minúsculas.
- Ignorar acentos (`São` ~= `sao`).
- Respeitar limite de resultados:
  - default: 10
  - máximo: 50
  - valores inválidos (negativo, zero, não numérico) devem cair no default, sem gerar comportamento inesperado.
- Retornar em ordem alfabética (A-Z), independente de onde o termo buscado aparece no nome.
- Tratar entradas inválidas (ex.: busca vazia) retornando lista vazia, sem erro 500.

## O que está pronto

- Estrutura do projeto NestJS.
- Módulo, controller e service implementados.
- Lista base de cidades em `src/cities/cities.constant.ts`.

## Onde investigar

- `src/cities/cities.service.ts`

## Sua tarefa

1. Escrever testes unitários do `CitiesService` cobrindo os cenários das regras de negócio acima — incluindo casos de borda (acentuação, limite `0`, negativo, acima do máximo, não numérico, busca vazia).
2. Escrever testes e2e do endpoint (`CitiesController`).
3. Identificar qualquer divergência entre o comportamento real e as regras de negócio descritas.
4. Entregar um relatório curto (Markdown ou planilha) com:
   - Status de cada regra (✅ atende / ❌ não atende)
   - Para cada divergência: descrição, passos para reproduzir, severidade (alta/média/baixa) e evidência (output do teste)

## Avaliação

- Cobertura de cenários (não só o caminho feliz)
- Qualidade e clareza dos testes escritos
- Capacidade de identificar divergências sem que sejam apontadas
- Clareza e objetividade do relatório final

Não é necessário encontrar 100% dos problemas para uma boa avaliação — priorize profundidade e clareza sobre volume.

## Como rodar

```bash
npm install
npm run start:dev
```

Servidor em `http://localhost:3000`.

## Testes

```bash
npm run test        # unitários
npm run test:e2e    # end-to-end
```

## Entrega

- Repositório (branch ou fork) com os testes implementados
- Relatório de conformidade (arquivo separado)

**Prazo:** [definir]

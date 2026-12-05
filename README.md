# QA E2E — GastroCore Lab CI

[![QA E2E - GastroCore Lab](https://github.com/marcoscezar19/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)](https://github.com/marcoscezar19/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

Este repositório executa testes E2E automatizados com Playwright contra `https://lab.gastrocore.cesic.com.br` em cada `push` e `pull_request` na `main`, em execuções manuais (`workflow_dispatch`) e em rotina noturna agendada. Para evitar desperdício de runner e manter os resultados confiáveis, a esteira aplica cancelamento de execuções antigas por branch (`concurrency`), limite de tempo (`timeout-minutes`), tentativas em CI (`retries`) e coleta de `screenshot` e `trace` apenas em falhas, publicando o relatório HTML por 7 dias.
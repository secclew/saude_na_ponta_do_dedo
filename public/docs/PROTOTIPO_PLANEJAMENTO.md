# Saúde na ponta do dedo — Planejamento e Protótipo (documento)

## 1) Objetivo
Promover cuidado em saúde com foco em acolhimento e vínculo, oferecendo ferramentas simples para:
- Agendamento de consultas;
- Registro e acompanhamento de hábitos;
- Acesso a conteúdos educativos. 

## 2) Público-alvo (personas resumidas)
- **Paciente ocupado** (20-60 anos): quer praticidade para agendar e acompanhar rotina.
- **Responsável por familiar**: precisa centralizar informações de cuidados.
- **Profissional de saúde** (visão futura): visualização dos registros do paciente (fora do escopo desta entrega).

## 3) Requisitos funcionais
- RF01: Agendar consultas com especialidade, data e horário (LocalStorage).
- RF02: Listar, remover e validar agendamentos.
- RF03: Registrar hábitos (água, sono, exercício, alimentação).
- RF04: Exibir evolução em gráfico (últimos 7 registros) usando `<canvas>`.
- RF05: Guia com artigos filtráveis por categoria e busca.
- RF06: Formulário de contato com armazenamento local.

## 4) Requisitos não-funcionais
- RNF01: Aplicação 100% client-side (sem frameworks front-end e sem SSR).
- RNF02: Design responsivo, acessível (labels, foco visível).
- RNF03: Privacidade: dados apenas no navegador do usuário (sem backend).

## 5) Arquitetura e Tecnologias
- HTML5, CSS3, JavaScript puro.
- LocalStorage para persistência.
- Canvas API para gráfico.
- Organização em múltiplas páginas.

## 6) Navegação e Fluxo
- **Início →** Agendamento / Hábitos / Guia / Contato.
- **Agendamento:** formulário → salvar → tabela → remover.
- **Hábitos:** formulário → salvar/atualizar por data → tabela → gráfico.
- **Guia:** aplicar filtro e busca em tempo real.
- **Contato:** enviar mensagem (local).

## 7) Critérios de avaliação — como atendemos
- Criatividade + tema: ênfase em acolhimento e vínculo, mensagens claras, privacidade.
- Funcionalidade: formulários com validação, listas dinâmicas, gráfico, filtros.
- Tecnologias: uso correto de HTML/CSS/JS.
- Complexidade: múltiplas telas, persistência local, desenho de gráfico customizado.

## 8) Roteiro de testes rápidos
- Agendar duas consultas e remover uma.
- Registrar 7 dias de hábitos; verificar gráfico.
- Filtrar artigos por "nutrição" e buscar "água".
- Enviar uma mensagem em "Contato".

## 9) Identificação no site
Rodapé exibe o nome (editar em `footer` de cada página).

## 10) Próximos passos (opcional)
- Exportar registros para CSV.
- Autenticação básica (PIN local).
- Modo alto contraste.
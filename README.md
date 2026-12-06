# Mesa de Todo Dia | Página de vendas

Página de vendas em português do Brasil com seis fichas reais para experimentar, comparação de planos, oferta de upgrade e roleta de saída. As fotografias e a prévia do app acompanham o projeto. Só as seis amostras são públicas.

## Preços e entregas

| Caminho | Preço | Conteúdo |
| --- | --- | --- |
| Básico | R$ 10 | E-book em PDF com 150 receitas em 15 capítulos |
| Premium | De R$ 37 por R$ 27 | E-book, biblioteca digital com favoritos, planner e guia de substituições |
| Premium na saída | R$ 19,90 | A mesma entrega do Premium |
 
A garantia anunciada é de sete dias para ambos os planos. Configure o envio dos produtos no serviço de pagamento: o PDF no Básico e o acesso ao app e aos materiais completos nas duas ofertas Premium.

## Ativar pagamentos

Abra `checkout.js` e atribua os três endereços HTTPS públicos fornecidos pela sua plataforma de vendas. As chaves `basico`, `premium` e `saida` correspondem respectivamente aos valores de R$ 10, R$ 27 e R$ 19,90. Confirme no provedor que cada link cobra o valor correspondente e entrega o produto certo. Se faltar um endereço, o visitante verá que aquele checkout está indisponível.

## GitHub e Vercel

1. Extraia o ZIP e envie os arquivos para a raiz do seu repositório GitHub. Deixe `index.html`, `package.json` e `vercel.json` no mesmo nível.
2. Na Vercel, importe esse repositório como projeto. Use a pasta do projeto como **Root Directory** e **Other** como framework, caso seja solicitado.
3. O arquivo `vercel.json` define o build como `node scripts/build.mjs` e a saída como `dist`. O projeto usa Node.js 18 ou superior, sem pacotes de terceiros. Publique e abra a URL fornecida.
4. Na página publicada, confira as duas opções do pop-up do Básico e o preço do checkout da roleta antes de iniciar os anúncios.

Para pré-visualizar localmente, abra `index.html` no navegador. Também é possível executar `npm run build` e servir a pasta `dist` por HTTP. O build copia apenas os arquivos públicos. Os PDFs completos e a aplicação de membros são entregues separadamente.

## Comportamento das ofertas

Ao escolher o Básico, o visitante vê o conteúdo adicional do Premium e pode continuar com R$ 10 ou escolher o Premium. O botão de fechar e a tecla Esc retornam à página.

No desktop, a saída do ponteiro pelo topo, após interação, abre a roleta. No celular, o sinal é voltar ao topo depois de percorrer a página. O link **Antes de sair** no rodapé também permite abri-la. A abertura automática ocorre uma vez por sessão da aba. O navegador mantém seu comportamento normal de voltar e fechar.

O texto da roleta apresenta os R$ 19,90 como preço garantido. O giro termina no setor Premium. Depois de liberado, o valor permanece nos botões Premium durante a sessão, inclusive depois de atualizar a página.

## Decisões de conteúdo

A página de receitas de referência mostra variedade, ingredientes de mercado e custos por porção. Na primeira tela, a LP mostra um prato do acervo com o custo e a proteína estimados. As fichas abertas deixam o visitante conferir o rendimento e o modo de preparo antes de comprar.

A referência dos bottons demonstra uma ferramenta antes da oferta. Aqui a pessoa abre seis fichas e vê uma tela real da biblioteca. Os R$ 17 adicionais do Premium correspondem ao acesso ao app, ao planejamento semanal e ao guia de trocas. O valor de referência do Premium é R$ 37, conforme definido para esta campanha.

### Referências

- [Página de receitas](https://receitas150proteicaspobre.fernandaaraujo.com/)
- [Página dos bottons](https://bottons2.vercel.app/)
- [Configuração de projeto na Vercel](https://vercel.com/docs/project-configuration)

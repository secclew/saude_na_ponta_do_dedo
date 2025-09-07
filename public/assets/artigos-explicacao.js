
function abrirExplicacao(topico) {
  const explicacoes = {
    alimentacao: `
      <p>Para manter uma boa alimentação saudável, é essencial adotar um cardápio equilibrado, rico em frutas, verduras, legumes e grãos integrais, reduzindo o consumo de alimentos processados, açúcares e gorduras saturadas. Beber bastante água e praticar atividade física regularmente também são componentes fundamentais de um estilo de vida saudável.</p>

      <h3>Dicas detalhadas:</h3>
      <ul>
        <li><strong>Priorize alimentos in natura e minimamente processados:</strong> Frutas, verduras, legumes, grãos integrais, carnes magras e peixes devem ser a base da sua alimentação.</li>
        <li><strong>Reduza o consumo de alimentos processados e ultraprocessados:</strong> Evite embutidos, salgadinhos, refrigerantes, doces e alimentos com muitos aditivos químicos.</li>
        <li><strong>Controle o consumo de gorduras saturadas e açúcares:</strong> Prefira fontes saudáveis de gordura, como abacate e azeite, e reduza o consumo de açúcar adicionado.</li>
        <li><strong>Beba água regularmente:</strong> Mantenha-se hidratado ao longo do dia, pois a água é essencial para o bom funcionamento do organismo.</li>
        <li><strong>Coma em horários regulares e com atenção:</strong> Evite pular refeições e procure comer em um ambiente tranquilo, prestando atenção aos sinais de fome e saciedade.</li>
        <li><strong>Varie o cardápio:</strong> Inclua diferentes grupos de alimentos para garantir a ingestão de todos os nutrientes necessários.</li>
        <li><strong>Planeje suas refeições:</strong> Prepare as refeições com antecedência para evitar escolhas impulsivas e pouco saudáveis.</li>
        <li><strong>Consulte um profissional:</strong> Procure um nutricionista para montar um plano alimentar personalizado e adequado às suas necessidades.</li>
        <li><strong>Atividade física:</strong> Além da alimentação, pratique exercícios físicos regularmente para complementar os benefícios de uma alimentação saudável.</li>
      </ul>

      <h3>Outras dicas importantes:</h3>
      <ul>
        <li><strong>Leia os rótulos dos alimentos:</strong> Verifique a lista de ingredientes e os valores nutricionais para fazer escolhas mais conscientes.</li>
        <li><strong>Seja crítico com a publicidade:</strong> Desconfie de propagandas enganosas e procure informações confiáveis sobre alimentação.</li>
        <li><strong>Compartilhe conhecimento:</strong> Divulgue essas dicas com amigos e familiares para promover um estilo de vida mais saudável para todos.</li>
      </ul>
    `,
    exercicios: `
      <p>Exercícios físicos na terceira idade ajudam na mobilidade, na saúde cardiovascular e no bem-estar emocional. Caminhadas, alongamentos e atividades leves são recomendadas para manter o corpo ativo e prevenir doenças.</p>

      <h3>Tipos de exercícios recomendados:</h3>
      <ul>
        <li><strong>Caminhadas:</strong> Melhora a saúde cardiovascular, controla a pressão arterial e reduz o colesterol.</li>
        <li><strong>Atividades na água:</strong> Natação e hidroginástica são ideais, pois não sobrecarregam as articulações e permitem um bom movimento.</li>
        <li><strong>Alongamento:</strong> Ajuda a melhorar a flexibilidade, a capacidade funcional e a qualidade de vida.</li>
        <li><strong>Dança:</strong> Contribui para o condicionamento aeróbico, força muscular, equilíbrio e coordenação motora.</li>
        <li><strong>Musculação (exercícios resistidos):</strong> Fortalece os músculos, melhora a segurança articular e é benéfico para o sistema cardiovascular.</li>
        <li><strong>Exercícios para o dia a dia:</strong> Agachamentos e exercícios para braços e pernas podem ser feitos em casa para melhorar a mobilidade em atividades cotidianas, como sentar e levantar.</li>
      </ul>

      <h3>Dicas para começar e manter a prática:</h3>
      <ul>
        <li><strong>Consulte um médico:</strong> É essencial ter orientação médica e de um profissional de educação física antes de começar qualquer atividade.</li>
        <li><strong>Respeite os limites:</strong> Não force o corpo e pare se sentir qualquer desconforto, dor ou instabilidade.</li>
        <li><strong>Use equipamentos adequados:</strong> Opte por roupas e sapatos confortáveis e seguros.</li>
        <li><strong>Crie uma rotina:</strong> Tente estabelecer uma rotina com atividades regulares e que sejam prazerosas.</li>
        <li><strong>Busque atividades em grupo:</strong> Atividades em grupo, como as de academias especializadas para a terceira idade, promovem bem-estar físico e social.</li>
        <li><strong>Mantenha a segurança em casa:</strong> Mantenha os ambientes iluminados, sem objetos ou fios que possam causar quedas e use apoio (como uma cadeira) se for preciso.</li>
        <li><strong>Motive-se:</strong> Celebre as pequenas conquistas e use a música e jogos para tornar o exercício mais leve e divertido.</li>
      </ul>
  
    `,
    hidratacao: `
      <p>A hidratação adequada regula a temperatura corporal, melhora a circulação e evita problemas renais. Beber água ao longo do dia é essencial para o funcionamento dos órgãos e para manter a energia.</p>
      <p>Para manter o corpo hidratado, beba bastante água ao longo do dia, mesmo sem sentir sede, e consuma alimentos ricos em água, como frutas e vegetais, que também fornecem eletrólitos essenciais. Evite o excesso de sal e álcool, pois podem desidratar o corpo. Faça uso de lembretes e mantenha uma garrafa de água sempre à mão.</p>

      <h3>Dicas de hidratação:</h3>
      <ul>
        <li><strong>Beba água regularmente:</strong> A água é o líquido mais hidratante e deve ser consumida ao longo do dia, sem esperar sentir sede.</li>
        <li><strong>Consuma alimentos ricos em água:</strong> Frutas e vegetais como melancia, laranja, pepino e folhas verdes são excelentes fontes de água e nutrientes, que ajudam a repor os eletrólitos do corpo.</li>
        <li><strong>Evite bebidas que desidratam:</strong> O consumo excessivo de sal e bebidas alcoólicas pode levar à desidratação e deve ser evitado, principalmente em climas quentes.</li>
        <li><strong>Utilize lembretes:</strong> Configure lembretes no celular ou mantenha um copo de água por perto para lembrar-se de beber líquidos durante o dia.</li>
        <li><strong>Varie as opções de líquidos:</strong> Além da água, pode incluir sucos naturais, água de coco e chás gelados, que também contribuem para a hidratação e podem fornecer outros benefícios.</li>
        <li><strong>Aumente o consumo em dias quentes:</strong> Em dias de calor ou durante a prática de atividades físicas, a necessidade de hidratação aumenta. Bebidas isotônicas podem ser uma boa opção para repor nutrientes.</li>
      </ul>
  
    `
  };

  const titulos = {
    alimentacao: "Como manter uma alimentação saudável",
    exercicios: "Exercícios para terceira idade",
    hidratacao: "Importância da hidratação"
  };

  const texto = explicacoes[topico];
  const titulo = titulos[topico];

  if (!texto) {
    alert("Explicação não disponível.");
    return;
  }

  const novaAba = window.open("", "_blank");
  novaAba.document.write(`
    <html>
      <head>
        <title>${titulo}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 30px;
            background-color: #f9f9f9;
            color: #333;
          }
          h2 {
            color: #2c3e50;
            margin-bottom: 20px;
          }
          h3 {
            margin-top: 30px;
            color: #34495e;
          }
          p {
            font-size: 18px;
            line-height: 1.6;
          }
          ul {
            font-size: 17px;
            line-height: 1.6;
            padding-left: 20px;
          }
          li {
            margin-bottom: 10px;
          }
          button {
            margin-top: 40px;
            padding: 10px 20px;
            font-size: 16px;
            background-color: #2c3e50;
            color: white;
            border: none;
            cursor: pointer;
          }
        </style>
      </head>
      <body>
        <h2>${titulo}</h2>
        <div>${texto}</div>
        <button onclick="window.close()">Fechar</button>
      </body>
    </html>
  `);
}

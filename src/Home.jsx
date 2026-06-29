export default function SistemaLixoEletronico() {
  

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">
      {/* não esquecer de adicionar o logo */}
<header className="bg-gradient-to-r from-green-700 to-green-800 text-white shadow-xl">
  {/* Barra Superior: Logo, Menu e Botões */}
  <div className="w-full px-6 md:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-green-600/30">
    
    {/* Logo */}
    <div className="flex items-center">
      <img
        src="/src/assets/logo_ecodrop_att.png"
        alt="EcoDrop Logo"
        className="h-20 md:h-24 w-auto object-contain transition-transform hover:scale-105"
      />
    </div>

    {/* Ações (Login / Cadastro) */}
    <div className="flex items-center gap-3">
      <button
        onClick={() => window.location.href = "/Login.jsx"}
        className="bg-transparent border border-white text-white px-5 py-2 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition-all duration-200"
      >
        Entrar
      </button>

      <button
        onClick={() => window.location.href = "/Cadastro.jsx"}
        className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-200"
      >
        Cadastrar-se
      </button>
    </div>
  </div>

  {/* Seção Hero / Boas-vindas (Texto Principal) */}
  <div className="w-full px-6 py-12 md:py-16 text-center max-w-5xl mx-auto flex flex-col items-center gap-4">
    <span className="bg-green-600 text-green-100 text-xs md:text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full">
      Iniciativa Ji-Paraná Sustentável
    </span>
    
    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
      O destino certo para o seu <span className="text-green-300">lixo eletrônico</span>.
    </h1>
    
    <p className="text-base md:text-xl text-green-100 max-w-3xl mx-auto font-light leading-relaxed">
      Conscientize-se sobre os impactos ambientais do descarte incorreto em nossa região. 
      Encontre pontos de coleta em Ji-Paraná e faça sua parte para proteger o nosso futuro.
    </p>

    {/* Botão de Chamada para Ação Rápida */}
    <div className="mt-4">
      <a 
        href="#pontos-coleta" 
        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all inline-block text-sm md:text-base"
      >
        Encontrar Ponto de Descarte na minha localidade→
      </a>
    </div>
  </div>
</header>

      {/* section da tarde */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-12 items-center">
  
  {/* Coluna de Texto e Informações (Ocupa 7 colunas em telas grandes) */}
  <div className="lg:col-span-7">
    <span className="text-green-600 font-semibold text-sm uppercase tracking-wider block mb-2">
      Conceito & Impacto
    </span>
    
    <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-6 leading-tight">
      O que é lixo eletrônico?
    </h2>
    
    <p className="text-lg text-gray-700 leading-relaxed mb-4">
      Também conhecido como <strong className="text-green-700">e-lixo</strong> ou REEE (Resíduos de Equipamentos Elétricos e Eletrônicos), ele engloba qualquer dispositivo eletrônico ou eletrodoméstico que chegou ao fim de sua vida útil ou foi descartado por obsolescência.
    </p>
    
    <p className="text-lg text-gray-700 leading-relaxed mb-8">
      Quando jogados no lixo comum, esses materiais quebram e liberam substâncias altamente tóxicas (como chumbo, mercúrio e cádmio). Elas contaminam o solo, infiltram-se nos lençóis freáticos e chegam até os rios de Ji-Paraná, gerando graves riscos à saúde pública e à fauna local.
    </p>

    {/* Destaques Rápidos / Mini Cards de Informação */}
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-xl">
        <h4 className="font-bold text-green-900 text-base mb-1">Componentes Valiosos</h4>
        <p className="text-sm text-gray-600">Possuem ouro, cobre e prata que podem ser reinseridos na indústria através da reciclagem.</p>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
        <h4 className="font-bold text-amber-900 text-base mb-1">Metais Pesados</h4>
        <p className="text-sm text-gray-600">Se incinerados ou enterrados incorretamente, acumulam-se no organismo humano causando doenças.</p>
      </div>
    </div>
  </div>

  {/* Coluna da Imagem e Estatística (Ocupa 5 colunas em telas grandes) */}
  <div className="lg:col-span-5 relative">
    {/* Card Principal com a Imagem */}
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-green-100 p-4 transform hover:-translate-y-1 transition-all duration-300">
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
        alt="Placa de circuito eletrônico e componentes"
        className="rounded-2xl w-full h-72 object-cover"
      />
      
      {/* Legenda informativa interna */}
      <div className="pt-4 px-2">
        <span className="text-xs text-gray-400 block uppercase font-medium tracking-wide">Exemplo clássico</span>
        <p className="text-sm font-medium text-gray-700">Placas de circuito contêm tanto elementos perigosos quanto minerais preciosos.</p>
      </div>
    </div>

    {/* Badge Flutuante de Alerta / Estatística */}
    <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-5 rounded-2xl shadow-2xl max-w-[220px] hidden sm:block transform rotate-2 hover:rotate-0 transition-transform">
      <p className="text-xs font-bold uppercase tracking-wider opacity-85 mb-1">Aviso Global</p>
      <p className="text-sm font-semibold leading-snug">
        Menos de <span className="text-xl font-extrabold text-blue-200">20%</span> de todo o e-lixo produzido no mundo é reciclado corretamente.
      </p>
    </div>
  </div>

</section>

      {/* impactos de descartar incorretamente */}
      <section id="impacto" className="bg-gradient-to-b from-red-50 to-white py-20 border-t border-red-100">
  <div className="max-w-6xl mx-auto px-6">
    
    {/* Cabeçalho da Seção */}
    <div className="text-center max-w-3xl mx-auto mb-16">
      <span className="text-red-600 font-bold text-xs uppercase tracking-widest bg-red-100 px-3 py-1 rounded-full">
        Consequências Reais
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-red-800 mt-3 mb-4">
        Os Impactos do Descarte Incorreto
      </h2>
      <p className="text-gray-600 text-lg">
        Quando eletrônicos vão para o lixo comum, o preço pago pelo meio ambiente e pela nossa comunidade é extremamente alto.
      </p>
    </div>

    {/* Grid de Cards */}
    <div className="grid md:grid-cols-3 gap-8">
      
      {/* Card 1: Contaminação Química */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-red-100/50 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
        <div className="absolute top-0 left-0 right-0 h-2 bg-red-500"></div>
        
        {/* Ícone estilizado em vez de emoji */}
        <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-2xl group-hover:scale-110 transition-transform">
          ☠️
        </div>
        
        <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-red-600 transition-colors">
          Contaminação Severa
        </h3>
        
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          Componentes internos possuem metais pesados como <strong className="text-red-700">chumbo, mercúrio, cádmio e bário</strong>. Ao entrarem em contato com a chuva nos lixões, geram o necrochorume, que infiltra profundamente no solo, inutilizando terras agrícolas e poluindo permanentemente aquíferos subterrâneos.
        </p>
      </div>

      {/* Card 2: Ecossistemas Locais */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-red-100/50 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
        <div className="absolute top-0 left-0 right-0 h-2 bg-red-500"></div>
        
        <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-2xl group-hover:scale-110 transition-transform">
          🌱
        </div>
        
        <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-red-600 transition-colors">
          Desequilíbrio Ambiental
        </h3>
        
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          A presença de carcaças plásticas e componentes não biodegradáveis bloqueia o crescimento da flora nativa. Além disso, a fauna local absorve esses compostos químicos ao consumir água contaminada, o que bioacumula toxinas na cadeia alimentar, afetando rios importantes como o <strong className="text-red-700">Rio Machado</strong>.
        </p>
      </div>

      {/* Card 3: Saúde Pública */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-red-100/50 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
        <div className="absolute top-0 left-0 right-0 h-2 bg-red-500"></div>
        
        <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-2xl group-hover:scale-110 transition-transform">
          🩺
        </div>
        
        <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-red-600 transition-colors">
          Riscos à Saúde Humana
        </h3>
        
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          A queima informal ou manuseio sem proteção desses resíduos libera fumaça tóxica rica em dioxinas. A exposição crônica a esses elementos está diretamente associada a <strong className="text-red-700">distúrbios neurológicos graves</strong>, problemas renais crônicos, complicações respiratórias e mutações celulares em médio e longo prazo.
        </p>
      </div>

    </div>

    {/* Mensagem de Impacto / Conclusão */}
    <div className="mt-14 text-center">
      <p className="text-sm font-medium text-red-700 max-w-xl mx-auto border border-red-200 bg-red-50/50 px-6 py-3 rounded-2xl">
        ⚠️ <strong>Nota:</strong> Grande parte desses danos é irreversível para a natureza, mas 100% evitável através do descarte correto.
      </p>
    </div>

  </div>
</section>

      {/* descarte correto (como fazer) */}
      <section id="como-descartar" className="py-20 bg-gradient-to-b from-white to-green-50/60">
  <div className="max-w-6xl mx-auto px-6">
    
    {/* Cabeçalho da Seção */}
    <div className="text-center max-w-2xl mx-auto mb-14">
      <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
        Guia Prático
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-3 mb-4">
        Como realizar o descarte correto?
      </h2>
      <p className="text-gray-600 text-base md:text-lg leading-relaxed">
        Proteger Ji-Paraná é mais simples do que parece. Pequenas atitudes na hora de se desfazer de um aparelho mudam tudo.
      </p>
    </div>

    {/* Containers Lado a Lado */}
    <div className="grid md:grid-cols-2 gap-8 items-start">
      
      {/* Coluna Positiva: Faça Isso */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-emerald-100 transform hover:scale-[1.01] transition-transform duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg">
            ✨
          </div>
          <h3 className="text-2xl font-bold text-emerald-800">
            Práticas Recomendadas
          </h3>
        </div>

        <ul className="space-y-6 text-gray-700">
          <li className="flex gap-4">
            <span className="text-emerald-500 font-bold text-xl mt-0.5">✔</span>
            <div>
              <strong className="text-gray-900 block font-semibold text-base">Utilize os pontos EcoDrop</strong>
              <span className="text-sm text-gray-600">Entregue seus eletrônicos antigos nos pontos de coleta especializados espalhados pela cidade.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-emerald-500 font-bold text-xl mt-0.5">✔</span>
            <div>
              <strong className="text-gray-900 block font-semibold text-base">Isole pilhas e baterias</strong>
              <span className="text-sm text-gray-600">Remova-as dos aparelhos e guarde-as em um recipiente seco até o momento de levar ao descarte correto.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-emerald-500 font-bold text-xl mt-0.5">✔</span>
            <div>
              <strong className="text-gray-900 block font-semibold text-base">Pratique a doação consciente</strong>
              <span className="text-sm text-gray-600">Se o computador ou celular ainda funciona, ele pode ser útil para projetos sociais ou escolas locais.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-emerald-500 font-bold text-xl mt-0.5">✔</span>
            <div>
              <strong className="text-gray-900 block font-semibold text-base">Apoie a economia circular</strong>
              <span className="text-sm text-gray-600">Dê preferência a empresas, cooperativas e marcas que possuem programas oficiais de logística reversa.</span>
            </div>
          </li>
        </ul>
      </div>

      {/* Coluna Protetora: O que Evitar */}
      <div className="bg-gray-50/80 rounded-3xl p-8 shadow-lg border border-gray-200/60 transform hover:scale-[1.01] transition-transform duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center font-bold text-lg">
            💡
          </div>
          <h3 className="text-2xl font-bold text-gray-800">
            O que devemos evitar
          </h3>
        </div>

        <ul className="space-y-6 text-gray-600">
          <li className="flex gap-4">
            <span className="text-amber-500 font-bold text-lg mt-0.5">✕</span>
            <div>
              <strong className="text-gray-800 block font-semibold text-base">Misturar com o lixo comum</strong>
              <span className="text-sm text-gray-500">O caminhão de lixo convencional não possui a estrutura para transportar resíduos químicos de forma segura.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-amber-500 font-bold text-lg mt-0.5">✕</span>
            <div>
              <strong className="text-gray-800 block font-semibold text-base">Abandonar em terrenos ou calçadas</strong>
              <span className="text-sm text-gray-500">A exposição ao sol e à chuva acelera o desgaste dos componentes, liberando substâncias nocivas ao ar livre.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-amber-500 font-bold text-lg mt-0.5">✕</span>
            <div>
              <strong className="text-gray-800 block font-semibold text-base">Tentar queimar ou desmontar em casa</strong>
              <span className="text-sm text-gray-500">A incineração caseira libera gases perigosos imediatamente. A desmontagem exige ferramentas de proteção.</span>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="text-amber-500 font-bold text-lg mt-0.5">✕</span>
            <div>
              <strong className="text-gray-800 block font-semibold text-base">Descarte próximo à natureza</strong>
              <span className="text-sm text-gray-500">Rios, igarapés e matas sofrem danos prolongados quando usados incorretamente como depósito de e-lixo.</span>
            </div>
          </li>
        </ul>
      </div>

    </div>

    {/* Mensagem Conclusiva de Encerramento */}
    <div className="mt-16 text-center max-w-xl mx-auto bg-emerald-600 text-white p-6 rounded-3xl shadow-xl">
      <h4 className="font-bold text-lg mb-1">Obrigado por fazer a sua parte! 🌿</h4>
      <p className="text-xs text-emerald-100 leading-relaxed">
        Ao escolher o descarte sustentável, você ajuda a manter a nossa Ji-Paraná limpa, saudável e tecnológica da maneira certa.
      </p>
    </div>

  </div>
</section>

      {/* coleta em jipa */}
      {/* verificar por que a pré-visualização não está funcionando */}
<section id="pontos-coleta" className="py-16 bg-gradient-to-b from-green-50/50 to-white">
  <div className="max-w-5xl mx-auto px-6 text-center">
    
    {/* Cabeçalho de Orientação */}
    <div className="mb-10">
      <h2 className="text-3xl font-bold text-green-800 mb-3">
        Onde descartar em Ji-Paraná?
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
        Explore o mapa interativo abaixo para encontrar postos de coleta parceiros, lixeiras eletrônicas e pontos autorizados de coleta ecológica perto de você.
      </p>
    </div>

    {/* Container do Mapa com o Efeito Cobra / LED Corrigido */}
    <div className="relative w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl mb-8 flex items-center justify-center p-[3px] bg-gray-900 group">
      
      {/* Luz que gira por trás (Efeito Cobra / LED) */}
      <div className="absolute inset-0 w-[200%] h-[200%] top-[-50%] left-[-50%] bg-[conic-gradient(from_0deg,transparent_20%,#10b981_40%,#3b82f6_60%,transparent_80%)] animate-[spin_5s_linear_infinite] opacity-70 group-hover:animate-[spin_2.5s_linear_infinite] transition-all"></div>
      
      {/* Fundo interno que cobre o centro e serve de base para o iframe */}
      <div className="w-full h-full bg-white rounded-[22px] overflow-hidden z-10 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1m1d62432.84646271954!2d-61.993739726244495!3d-10.88358487739502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1scoleta%20de%20lixo!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Pontos de coleta de lixo eletrônico em Ji-Paraná"
          className="w-full h-full"
        />
      </div>
    </div>

    {/* Área do Botão de Ação Auxiliar */}
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="https://www.google.com.br/maps/search/coleta+de+lixo/@-10.8884551,-61.972172,13.25z"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-green-700 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-md hover:bg-green-800 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-250 w-full sm:w-auto justify-center"
      >
        <span>🗺️</span> Abrir no aplicativo do Google Maps
      </a>
      
      <p className="text-xs text-gray-400 max-w-xs text-center sm:text-left leading-tight">
        Se preferir, use o GPS do celular para traçar a rota mais rápida até o ecoponto.
      </p>
    </div>

  </div>
</section>

{/* NÃO MEXER NA PRÉ VISUALIZAÇÃO !!! */}

      {/* Estatísticas */}
      <section id="por-que-reciclar" className="py-20 bg-gray-50 border-t border-gray-100">
  <div className="max-w-6xl mx-auto px-6">
    
    {/* Cabeçalho da Seção */}
    <div className="text-center max-w-2xl mx-auto mb-16">
      <span className="text-green-700 font-bold text-xs uppercase tracking-widest bg-green-100 px-3 py-1 rounded-full">
        Vantagens Reais
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-3 mb-4">
        Por que reciclar o lixo eletrônico?
      </h2>
      <p className="text-gray-600 text-base md:text-lg">
        A reciclagem de eletrônicos vai muito além de evitar a sujeira: ela move a economia, gera empregos e poupa o planeta.
      </p>
    </div>

    {/* Grid de 4 Colunas com Estatísticas/Benefícios */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
      
      {/* Card 1: Economia Circular */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-green-700 mb-3 tracking-tight">70%</h3>
          <h4 className="font-bold text-gray-800 mb-2 text-base">Reaproveitamento</h4>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          Até 70% dos metais e plásticos encontrados em placas de circuitos e fiações podem voltar para as indústrias como matéria-prima nova.
        </p>
      </div>

      {/* Card 2: Poupando Mineração */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-green-700 mb-3 tracking-tight">10x</h3>
          <h4 className="font-bold text-gray-800 mb-2 text-base">Mais Eficiente</h4>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          Extrair ouro e cobre de placas eletrônicas velhas consome até 10 vezes menos energia do que escavar e minerar a natureza do zero.
        </p>
      </div>

      {/* Card 3: Geração de Renda */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-green-700 mb-3 tracking-tight">+Empregos</h3>
          <h4 className="font-bold text-gray-800 mb-2 text-base">Impacto Social</h4>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          A triagem e a destinação correta desses materiais fortalecem cooperativas de reciclagem locais, gerando renda para famílias da nossa região.
        </p>
      </div>

      {/* Card 4: Legislação */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-green-700 mb-3 tracking-tight">100%</h3>
          <h4 className="font-bold text-gray-800 mb-2 text-base">Conformidade Legal</h4>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          Garante que cidadãos e comércios de Ji-Paraná sigam rigidamente as diretrizes da Política Nacional de Resíduos Sólidos (PNRS).
        </p>
      </div>

    </div>
  </div>
</section>

{/* Footer Modernizado */}
<footer className="bg-gray-900 text-gray-400 pt-12 pb-8 border-t border-gray-800">
  <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
    
    {/* Lado Esquerdo: Identidade */}
    <div className="text-center md:text-left">
      <h3 className="text-white text-xl font-bold tracking-wide">EcoDrop</h3>
      <p className="text-xs text-gray-500 mt-1">Conscientização e descarte inteligente de lixo eletrônico em Ji-Paraná.</p>
    </div>

    {/* Lado Direito: Direitos e Assinatura */}
    <div className="text-center md:text-right">
      <p className="text-xs text-gray-500">
        © 2026 EcoDrop. Desenvolvido por <span className="text-green-500 font-medium">Bruno Matheus</span>.
      </p>
      <p className="text-[10px] text-gray-600 mt-1">Todos os direitos reservados.</p>
    </div>

  </div>
</footer>
    </div>
  );
}

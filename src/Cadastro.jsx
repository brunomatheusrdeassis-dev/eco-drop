import { useState } from 'react';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleCadastro = (e) => {
    e.preventDefault();
    // Aqui entra a lógica futura de salvamento de usuário
    alert(`Usuário ${nome} cadastrado com sucesso!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 max-w-md w-full transition-all duration-500 hover:shadow-xl">
        
        {/* Header do Form */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-green-700 tracking-tight">
            Criar Conta
          </h2>
          <p className="text-gray-500 mt-2 text-sm px-4">
            Junte-se ao EcoDrop e faça parte da mudança sustentável.
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleCadastro} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome completo"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              E-mail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu-email@exemplo.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Senha
            </label>
            <input
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Crie uma senha segura"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>

          {/* Botão de Envio */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-bold py-3 rounded-xl shadow-md hover:bg-blue-600 active:scale-[0.98] transition-all duration-200"
          >
            Cadastrar
          </button>
        </form>

        {/* Links de Redirecionamento sem Router */}
        <div className="mt-6 text-center space-y-3">
          <p className="text-sm text-gray-600">
            Já possui uma conta?{' '}
            <button
              onClick={() => (window.location.href = '/Login.jsx')}
              className="text-green-700 font-bold hover:underline bg-transparent border-none cursor-pointer"
            >
              Fazer Login
            </button>
          </p>
          
          <button
            onClick={() => (window.location.href = '/Home.jsx')}
            className="text-xs text-gray-400 hover:text-gray-600 transition"
          >
            ← Voltar para a Página Inicial
          </button>
        </div>

      </div>
    </div>
  );
}
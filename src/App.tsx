import { UserForm } from "./components/user-form"

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Cadastro de Usuário</h1>
          <p className="text-slate-600">Preencha o formulário para testar a integração com API</p>
        </div>
        <UserForm />
      </div>
    </main>
  )
}

export default App

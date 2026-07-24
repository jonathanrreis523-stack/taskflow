import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import TarefaForm from "./components/TarefaForm.jsx";
import TarefaCard from "./components/TarefaCard.jsx";

const API = "https://jsonplaceholder.typicode.com/posts";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [tarefaEmEdicao, setTarefaEmEdicao] = useState(null);

  // ===== GET: buscar as tarefas quando a página abre (JÁ ESTÁ PRONTO) =====
  useEffect(() => {
    async function buscarTarefas() {
      try {
        const resposta = await fetch(`${API}?_limit=5`);
        const dados = await resposta.json();
        setTarefas(dados);
      } catch (e) {
        setErro("Não foi possível carregar as tarefas.");
      } finally {
        setCarregando(false);
      }
    }
    buscarTarefas();
  }, []);

  // ===== POST: criar uma nova tarefa =====
  async function handleCriar(nova) {
    // TODO (aula de hoje): enviar 'nova' para a API com method: "POST",
    // pegar a tarefa que o servidor devolve e colocá-la no início de 'tarefas'.
    console.warn("handleCriar ainda não implementado ->", nova);
  }

  // ===== PUT: atualizar uma tarefa que já existe =====
  async function handleAtualizar(id, dados) {
    // TODO (aula de hoje): enviar 'dados' para a API em /posts/id com method: "PUT",
    // e substituir a tarefa correspondente dentro de 'tarefas'.
    console.warn("handleAtualizar ainda não implementado ->", id, dados);
    setTarefaEmEdicao(null);
  }

  // ===== DELETE: remover uma tarefa =====
  async function handleExcluir(id) {
    // TODO (aula de hoje): apagar a tarefa na API em /posts/id com method: "DELETE",
    // e remover essa tarefa de 'tarefas'.
    console.warn("handleExcluir ainda não implementado ->", id);
  }

  return (
    <>
      <Header />
      <main className="page">
        <TarefaForm
          tarefaEmEdicao={tarefaEmEdicao}
          onCriar={handleCriar}
          onAtualizar={handleAtualizar}
          onCancelar={() => setTarefaEmEdicao(null)}
        />

        <h2 className="section-title">Suas tarefas</h2>

        {carregando && <div className="aviso">Carregando tarefas...</div>}
        {erro && <div className="aviso erro">{erro}</div>}

        {!carregando && !erro && (
          <div className="lista">
            {tarefas.map((tarefa) => (
              <TarefaCard
                key={tarefa.id}
                tarefa={tarefa}
                onEditar={setTarefaEmEdicao}
                onExcluir={handleExcluir}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

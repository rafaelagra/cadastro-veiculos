// Importamos os dois hooks que a atividade exige
import { useState, useEffect } from 'react'

// Endereço ILUSTRATIVO: este endpoint não existe e nada é enviado para ele
const ENDPOINT_ILUSTRATIVO = 'https://api.example.com/veiculos'

// Ano máximo aceito: o ano atual + 1 (carros "modelo do ano que vem")
const ANO_MAXIMO = new Date().getFullYear() + 1

// Função que valida UM campo e devolve a mensagem de erro ('' = sem erro)
function validarCampo(nome, valor) {
  const texto = valor.trim()

  if (texto === '') {
    return 'Campo obrigatório.'
  }

  if (nome === 'placa') {
    // Aceita placa antiga (ABC1234) e Mercosul (ABC1D23), com ou sem hífen
    const placaSemHifen = texto.toUpperCase().replace('-', '')
    const formatoPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/
    if (!formatoPlaca.test(placaSemHifen)) {
      return 'Placa inválida. Use ABC1234 ou ABC1D23.'
    }
  }

  if (nome === 'marca' && texto.length < 2) {
    return 'A marca deve ter pelo menos 2 caracteres.'
  }

  if (nome === 'modelo' && texto.length < 2) {
    return 'O modelo deve ter pelo menos 2 caracteres.'
  }

  if (nome === 'ano') {
    const ano = Number(texto)
    if (!/^[0-9]{4}$/.test(texto) || ano < 1900 || ano > ANO_MAXIMO) {
      return `Informe um ano entre 1900 e ${ANO_MAXIMO}.`
    }
  }

  if (nome === 'cor' && texto.length < 3) {
    return 'A cor deve ter pelo menos 3 caracteres.'
  }

  return ''
}

export default function FormularioVeiculo() {
  // ESTADO 1: o que o usuário digitou em cada campo
  const [dados, setDados] = useState({
    placa: '',
    marca: '',
    modelo: '',
    ano: '',
    cor: '',
  })

  // ESTADO 2: a mensagem de erro de cada campo ('' = sem erro)
  const [erros, setErros] = useState({
    placa: '',
    marca: '',
    modelo: '',
    ano: '',
    cor: '',
  })

  // ESTADO 3: o formulário inteiro está válido? (controla o botão Salvar)
  const [formularioValido, setFormularioValido] = useState(false)

  // ESTADO 4: a requisição POST montada (null = ainda não foi montada)
  const [requisicao, setRequisicao] = useState(null)

  // EVENTO onChange: roda a cada tecla digitada em qualquer campo
  function handleChange(evento) {
    const { name, value } = evento.target

    // Guarda o novo valor, mantendo os outros campos como estavam
    setDados({ ...dados, [name]: value })

    // Valida o campo NA HORA e guarda a mensagem de erro
    setErros({ ...erros, [name]: validarCampo(name, value) })

    // Se o usuário mudou algo, a requisição antiga deixa de valer
    setRequisicao(null)
  }

  // useEffect: roda depois da renderização, sempre que "dados" ou "erros" mudarem
  useEffect(() => {
    const todosPreenchidos = Object.values(dados).every(
      (valor) => valor.trim() !== ''
    )
    const semErros = Object.values(erros).every((erro) => erro === '')

    // Atualiza o estado que habilita ou desabilita o botão Salvar.
    // (Uso intencional: o enunciado exige que o useEffect controle o botão.)
    // eslint-disable-next-line react/set-state-in-effect
    setFormularioValido(todosPreenchidos && semErros)
  }, [dados, erros])

  // Clique em Salvar: monta (mas NÃO envia) a requisição POST
  function handleSubmit(evento) {
    evento.preventDefault() // impede o navegador de recarregar a página

    // Objeto JavaScript com os dados do veículo
    const veiculo = {
      placa: dados.placa.trim().toUpperCase().replace('-', ''),
      marca: dados.marca.trim(),
      modelo: dados.modelo.trim(),
      ano: Number(dados.ano),
      cor: dados.cor.trim(),
    }

    // Representação da requisição HTTP
    setRequisicao({
      metodo: 'POST',
      url: ENDPOINT_ILUSTRATIVO,
      cabecalhos: { 'Content-Type': 'application/json' },
      corpo: JSON.stringify(veiculo, null, 2), // objeto JS -> texto JSON
    })
  }

  return (
    <>
      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <div className="campo">
          <label htmlFor="placa">Placa</label>
          <input
            id="placa"
            name="placa"
            type="text"
            placeholder="ABC1D23"
            maxLength={8}
            value={dados.placa}
            onChange={handleChange}
          />
          {erros.placa && <span className="erro">{erros.placa}</span>}
        </div>

        <div className="campo">
          <label htmlFor="marca">Marca</label>
          <input
            id="marca"
            name="marca"
            type="text"
            placeholder="Fiat"
            value={dados.marca}
            onChange={handleChange}
          />
          {erros.marca && <span className="erro">{erros.marca}</span>}
        </div>

        <div className="campo">
          <label htmlFor="modelo">Modelo</label>
          <input
            id="modelo"
            name="modelo"
            type="text"
            placeholder="Uno"
            value={dados.modelo}
            onChange={handleChange}
          />
          {erros.modelo && <span className="erro">{erros.modelo}</span>}
        </div>

        <div className="campo">
          <label htmlFor="ano">Ano</label>
          <input
            id="ano"
            name="ano"
            type="text"
            inputMode="numeric"
            placeholder="2020"
            maxLength={4}
            value={dados.ano}
            onChange={handleChange}
          />
          {erros.ano && <span className="erro">{erros.ano}</span>}
        </div>

        <div className="campo">
          <label htmlFor="cor">Cor</label>
          <input
            id="cor"
            name="cor"
            type="text"
            placeholder="Prata"
            value={dados.cor}
            onChange={handleChange}
          />
          {erros.cor && <span className="erro">{erros.cor}</span>}
        </div>

        <button type="submit" disabled={!formularioValido}>
          Salvar
        </button>
      </form>

      {requisicao && (
        <section className="requisicao">
          <h2>Requisição POST montada</h2>
          <p className="aviso">
            Endpoint ilustrativo: a requisição apenas é exibida, não é enviada.
          </p>
          <pre>
            {`${requisicao.metodo} ${requisicao.url}\n`}
            {`Content-Type: ${requisicao.cabecalhos['Content-Type']}\n\n`}
            {requisicao.corpo}
          </pre>
        </section>
      )}
    </>
  )
}

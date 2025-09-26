const LembreteEntrada = ({ valor, atualizarTexto, adicionarLembrete }) => {
    return (
        <div className="row g-2 justify-content-center">
            <div className="col-12 col-md-8">
                <input
                    type="text"
                    className="form-control rounded w-100 border border-primary"
                    placeholder="Digite seu Lembrete"
                    value={valor}
                    onChange={atualizarTexto}
                />
            </div>
            <div className="col-12 col-md-8">
                <button
                    className="btn btn-outline-primary w-100"
                    onClick={adicionarLembrete}
                >
                    OK
                </button>
            </div>
        </div>
    )
}
export default LembreteEntrada;
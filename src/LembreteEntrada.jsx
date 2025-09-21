const LembreteEntrada = () => {
    return (
        <div className="row g-2 justify-content-center bg-primary">
            <div className="col-12 col-md-8">
                <input 
                type="text" 
                className="rounded w-100 border border-primary text-center"
                placeholder="Digite seu Lembrete"
                />
            </div>
            <div className="col-12 col-md-8 ">
                <button className="rounded w-100 border border-primary">OK</button>
            </div>
        </div>
    )
}
export default LembreteEntrada;
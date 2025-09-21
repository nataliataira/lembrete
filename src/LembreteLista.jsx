import LembreteItem from "./LembreteItem";

const LembreteLista = () => {
    return (
        <div className="row g-2 justify-content-center align-itens-center mb-3">
            <div className="col-12 col-md-8 border border-primary rounded p-2 pe-4">
                <LembreteItem titulo="Preparar aula de programação" />
                <LembreteItem titulo="Fazer feira" />
                <LembreteItem titulo="Preparar marmitas" />
            </div>
        </div>
    )
}
export default LembreteLista;
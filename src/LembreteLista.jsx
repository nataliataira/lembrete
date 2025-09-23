import LembreteItem from "../src/LembreteItem";

const LembreteLista = ({ itens = [], remove }) => {
    return (
        <div className="row g-2 justify-content-center align-itens-center mb-3">
            <div className="col-12 col-md-8 border border-primary rounded p-2 pe-4">
                {itens.length === 0 ? (
                    <div>Nenhum lembrete ainda</div>) : (
                        itens.map((titulo, idx) => 
                        <LembreteItem 
                        key={idx} 
                        titulo={titulo}
                        remove={() => remove(idx)}
                        />))}
            </div>
        </div>
    )
}
export default LembreteLista;
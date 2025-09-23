import LembreteItem from "../src/LembreteItem";

const LembreteLista = ({ itens = [], remove, mudaFavorito }) => {
  return (
    <div className="row g-2 justify-content-center align-items-center mb-3">
      <div className="col-12 col-md-8 border border-primary rounded p-2 pe-4">
        {itens.length === 0 ? (
          <div>Nenhum lembrete ainda</div>
        ) : (
          itens.map((item, idx) => (
            <LembreteItem
              key={idx}
              titulo={item.titulo}
              favorito={item.favorito}
              remove={() => remove(idx)}
              mudaFavorito={() => mudaFavorito(idx)}
            />
          ))
        )}
      </div>
    </div>
  );
};
export default LembreteLista;
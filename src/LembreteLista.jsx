import LembreteItem from "../src/LembreteItem";

const LembreteLista = ({ itens = [], removerLembrete, alternarFavorito }) => {
  return (
    <div className="row g-0 justify-content-center align-itens-center pb-4">
      <div className="col-12 col-md-8 border border-primary rounded text-center py-2">
        {itens.length === 0 ? (
          <div>Nenhum lembrete ainda</div>
        ) : (
          itens.map((item, indice) => (
            <LembreteItem
              key={indice}
              titulo={item.titulo}
              favorito={item.favorito}
              removerLembrete={() => removerLembrete(indice)}
              alternarFavorito={() => alternarFavorito(indice)}
            />
          ))
        )}
      </div>
    </div>
  );
};
export default LembreteLista;
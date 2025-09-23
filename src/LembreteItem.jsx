const LembreteItem = (props) => {
  return (
    <div className="row g-2 justify-content-center p">
      <div className="col-8">{props.titulo}</div>
      <div className="col-2">
        <button
          type="button"
          className="btn btn-link p-0 w-100"
          onClick={props.mudaFavorito}
          title={props.favorito ? "Desfavoritar" : "Favoritar"}
          style={{ textDecoration: "none", cursor: "pointer", fontSize: "1.25rem" }}
        >
          <i className={props.favorito ? "fa-solid fa-star" : "fa-regular fa-star"}></i>
        </button>
      </div>
      <div className="col-2">
        <button
          type="button"
          className="btn btn-link p-0 w-100"
          onClick={props.remove}
          title="Remover"
          style={{ textDecoration: "none", cursor: "pointer" }}
        >
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  );
};
export default LembreteItem;  
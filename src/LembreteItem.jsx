const LembreteItem = ( props ) => {
    return (
        <div className="row g-2 justify-content-center p">
            <div className="col-8">
                {props.titulo}
            </div>
            <div className="col-2">
                <i className="fa-regular fa-star"></i>
            </div>
            <div className="col-2">
                <i className="fa-solid fa-trash"></i>
            </div>
        </div>
    )
}
export default LembreteItem;
import LembreteEntrada from "../src/LembreteEntrada";
import LembreteLista from "../src/LembreteLista";

const App = () => {
  return (
    <div className="container">
      <div className="row my-2 py-2 g-2">
        <div className="col-12 col-lg-10 col-xxl-8 mx-auto text-center">
          <LembreteLista/>
          <LembreteEntrada/>
        </div>
      </div>
    </div>
  )
}
export default App;
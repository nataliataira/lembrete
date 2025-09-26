import LembreteEntrada from "../src/LembreteEntrada";
import LembreteLista from "../src/LembreteLista";
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      lembretes: [],
      textoAtual: "",
      filtro: "todos"
    };
  }

  atualizarTexto = (e) => {
    this.setState({ textoAtual: e.target.value });
  };

  adicionarLembrete = () => {
    const tituloNovo = this.state.textoAtual;
    if (!tituloNovo) return;
    this.setState((estadoAnterior) => ({
      lembretes: estadoAnterior.lembretes.concat({ titulo: tituloNovo, favorito: false }),
      textoAtual: ""
    }));
  };

  removerLembrete = (indice) => {
    this.setState((estadoAnterior) => ({
      lembretes: estadoAnterior.lembretes.filter((_, i) => i !== indice)
    }));
  };

  alternarFavorito = (indice) => {
    this.setState((estadoAnterior) => ({
      lembretes: estadoAnterior.lembretes.map((item, i) =>
        i === indice ? { titulo: item.titulo, favorito: !item.favorito } : item
      )
    }));
  };

  alternarFiltro = () => {
    this.setState((estadoAnterior) => ({
      filtro: estadoAnterior.filtro === "favoritos" ? "todos" : "favoritos"
    }));
  };

  render() {

    const itensFiltrados =
      this.state.filtro === "favoritos"
        ? this.state.lembretes.filter((x) => x.favorito)
        : this.state.lembretes;

    return (
      <div className="container">
        <div className="row my-2 py-2 g-2">
          <div className="col-12 col-lg-10 col-xxl-8 mx-auto">
            <div className="text-center mb-3">
              <button
                type="button"
                className="btn btn-outline-primary btn-sm mb-3 flex"
                onClick={this.alternarFiltro}
                title={this.state.filtro === "favoritos" ? "Mostrar todos" : "Mostrar apenas favoritos"}
              >
                {this.state.filtro === "favoritos" ? "Mostrar todos" : "Mostrar favoritos"}
              </button>
            </div>
            <LembreteLista
              itens={itensFiltrados}
              removerLembrete={this.removerLembrete}
              alternarFavorito={this.alternarFavorito}
            />
            <LembreteEntrada
              valor={this.state.textoAtual}
              atualizarTexto={this.atualizarTexto}
              adicionarLembrete={this.adicionarLembrete}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default App;
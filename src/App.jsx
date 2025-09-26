import LembreteEntrada from "../src/LembreteEntrada";
import LembreteLista from "../src/LembreteLista";
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      lembretes: [],
      texto: "",
      filtro: "todos"
    };
  }

  novoLembrete = (e) => {
    this.setState({ texto: e.target.value });
  };

  adiciona = () => {
    const tituloNovo = this.state.texto;
    if (!tituloNovo) return;
    this.setState((listaAnterior) => ({
      lembretes: listaAnterior.lembretes.concat({ titulo: tituloNovo, favorito: false }),
      texto: ""
    }));
  };

  remove = (posicao) => {
    this.setState((listaAnterior) => ({
      lembretes: listaAnterior.lembretes.filter((_, i) => i !== posicao)
    }));
  };

  mudaFavorito = (posicao) => {
    this.setState((listaAnterior) => ({
      lembretes: listaAnterior.lembretes.map((item, i) =>
        i === posicao ? { titulo: item.titulo, favorito: !item.favorito } : item
      )
    }));
  };

  alternarFiltro = () => {
    this.setState((listaAnterior) => ({
      filtro: listaAnterior.filtro === "favoritos" ? "todos" : "favoritos"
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
          <div className="col-12 col-lg-10 col-xxl-8 mx-auto text-center">

            <button
              type="button"
              className="btn btn-outline-primary btn-sm mb-3"
              onClick={this.alternarFiltro}
              title={this.state.filtro === "favoritos" ? "Mostrar todos" : "Mostrar apenas favoritos"}
            >
              {this.state.filtro === "favoritos" ? "Mostrar todos" : "Mostrar favoritos"}
            </button>

            <LembreteLista
              itens={itensFiltrados}
              remove={this.remove}
              mudaFavorito={this.mudaFavorito}
            />
            <LembreteEntrada
              valor={this.state.texto}
              novoLembrete={this.novoLembrete}
              adiciona={this.adiciona}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default App;
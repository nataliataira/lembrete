import LembreteEntrada from "../src/LembreteEntrada";
import LembreteLista from "../src/LembreteLista";
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      lembretes: [],
      texto: ""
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

  render() {
    return (
      <div className="container">
        <div className="row my-2 py-2 g-2">
          <div className="col-12 col-lg-10 col-xxl-8 mx-auto text-center">
            <LembreteLista
              itens={this.state.lembretes}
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
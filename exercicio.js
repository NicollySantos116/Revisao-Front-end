const pessoa ={
    nome:"Maria",
    falar: function(){
        console.log("Meu nome é " + this.nome);
        
    }
};

pessoa.falar();

const pessoa2 = {
  nome: "João",
  apresentar: function () {
    setTimeout(() => {
      console.log("Olá, meu nome é " + this.nome);
    }, 1000);
  },
};

pessoa2.apresentar();
import { computed, Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  historico= signal<string[]>([]);
  valorAtual = signal<string>('0');
  numeroAnterior = signal<number|null>(null);
  operadorAtual = signal<string|null>(null);

  adicionarNumero(num: string) {
    if (this.valorAtual() === '0'){
      this.valorAtual.set(num);
    }else{
      this.valorAtual.set(this.valorAtual() + num);
    }
  };

  adicionarDecimal(){
    if (!this.valorAtual().includes('.')){
      this.valorAtual.set(this.valorAtual() + '.');
    }
  };

  definirOperador(op: string){
    this.numeroAnterior.set(parseFloat(this.valorAtual()));
    this.operadorAtual.set(op);
    this.valorAtual.set('0');
  };

  calcular(){
    if(this.numeroAnterior() === null || this.operadorAtual === null) return;

    const n1 = this.numeroAnterior()!;
    const n2 = parseFloat(this.valorAtual());
    let resultado = 0;

    switch (this.operadorAtual()){
      case '+': resultado = n1 + n2; break;
      case '-': resultado = n1 - n2; break;
      case '*': resultado = n1 * n2; break;
      case '/':
        if(n2 === 0){
          this.valorAtual.set('Erro');
          return;
        }
        resultado = n1 / n2;
        break;
    }

    const operacao = `${n1} ${this.operadorAtual()} ${n2} = ${resultado}`;

    this.historico.update(lista =>{
      const novaLista = [...lista, operacao]
      const tamanhoMaxHistorico = 3
      return novaLista.slice(-tamanhoMaxHistorico);
    })

    this.valorAtual.set(resultado.toString());
    this.numeroAnterior.set(null);
    this.operadorAtual.set(null);
  };

  limpar(){
    this.valorAtual.set('0');
    this.numeroAnterior.set(null);
    this.operadorAtual.set(null);
  };

  apagarUltimo() {
    const atual = this.valorAtual();
    if (atual.length > 1){
      this.valorAtual.set(atual.slice(0, -1));
    } else{
      this.valorAtual.set('0');
    }
  };
}

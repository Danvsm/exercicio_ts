"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Pessoa {
    nome;
    renda;
    constructor(nome, renda) {
        this.nome = nome;
        this.renda = renda;
    }
    dizOla() {
        return `${this.nome} disse Ola mundo!`;
    }
}
class ContaBancaria {
    saldo = 0;
    numeroConta;
    constructor(numeroDaConta) {
        this.numeroConta = numeroDaConta;
    }
    static retornaNumeroBanco() {
        return 125;
    }
    getSaldo() {
        return this.saldo;
    }
    depositar(valor) {
        this.saldo += valor;
    }
}
class ContaBancariaPessoaFisica extends ContaBancaria {
    depositar(valor) {
        this.saldo = valor * 2;
    }
}
const contaDoPedro = new ContaBancariaPessoaFisica(123456);
//contaDoPedro.
ContaBancaria.retornaNumeroBanco();
//# sourceMappingURL=oo.js.map
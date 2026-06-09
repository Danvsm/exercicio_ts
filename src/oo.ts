class Pessoa {
    nome: string
    renda?: number | undefined

    constructor(nome: string, renda?: number){
        this.nome = nome;
        this.renda = renda;
    }

    dizOla(): string {
        return `${this.nome} disse Ola mundo!`
    }
}

class ContaBancaria {
    protected saldo: number = 0;
    numeroConta: number;

    constructor(numeroDaConta: number){
        this.numeroConta = numeroDaConta;
    }

    static retornaNumeroBanco() {
        return 125
    }

    private getSaldo() {
        return this.saldo
    }

    depositar(valor: number){
        this.saldo += valor
    }
}


class ContaBancariaPessoaFisica extends ContaBancaria{
     depositar(valor: number): void {
        this.saldo = valor * 2
    }
}

const contaDoPedro = new ContaBancariaPessoaFisica(123456)
//contaDoPedro.
ContaBancaria.retornaNumeroBanco()
class Cliente {
    #cpf
    constructor(nome, cpf, endereco){
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get cpf(){
        return this.#cpf
    }
    
    getNomeUpperCase(){
        return this.nome.toUpperCase()
    }

    getNomeLowerCase(){
        return this.nome.toLowerCase()
    }

    detalheCliente(){
        let detalhes = `Nome: ${this.getNomeLowerCase()}\n`;
        detalhes += `Estado: ${this.endereco.estado} cidade: ${this.endereco.cidade} rua: ${this.endereco.rua} numero: ${this.endereco.numero}\n`;
        this.telefones.forEach(tel => {
            detalhes += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
        });
        return detalhes;
    }
}

class Telefone {
    constructor(ddd,numero){
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado,cidade,rua,numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    getEstadoUpperCase(){
        return this.estado.toUpperCase()
    }
    
    getEstadoLowerCase(){
        return this.estado.toLowerCase()
    }
    
    getCidadeUpperCase(){
        return this.cidade.toUpperCase()
    }
    
    getCidadeLowerCase(){
        return this.cidade.toLowerCase()
    }
    
    getRuaUpperCase(){
        return this.rua.toUpperCase()
    }
    
    getRuaLowerCase(){
        return this.rua.toLowerCase()
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get cnpj(){
        return this.#cnpj
    }

    getRazaoSocialUpperCase(){
        return this.razaoSocial.toUpperCase()
    }
    
    getRazaoSocialLowerCase(){
        return this.razaoSocial.toLowerCase()
    }

    getNomeFantasiaUpperCase(){
        return this.nomeFantasia.toUpperCase()
    }
    
    getNomeFantasiaLowerCase(){
        return this.nomeFantasia.toLowerCase()
    }

    mostrarDetalhes() {
        let detalhesEmpresa = `Razão Social: ${this.getRazaoSocialUpperCase()}\n`;
        detalhesEmpresa += `Nome fantasia: ${this.getNomeFantasiaLowerCase()}\n`;
        detalhesEmpresa += `-----------------\n\n`;

        this.clientes.forEach(cliente =>{
            detalhesEmpresa += cliente.detalheCliente() + '\n';
        });

        return detalhesEmpresa;
    }
}



exports.Cliente = Cliente
exports.Telefone = Telefone
exports.Endereco = Endereco
exports.Empresa = Empresa
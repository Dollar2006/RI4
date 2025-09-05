const { Empresa, Cliente, Endereco, Telefone } = require('modulo_ri4');

const enderecoEmpresa = new Endereco("Caçapava", "São Paulo", 'Av. Brasil', '210');
const telefoneEmpresa1 = new Telefone('11', '999999999');
const telefoneEmpresa2 = new Telefone('21', '888888888');

const empresa = new Empresa("Tech Solutions Ltda.", "Tech Solutions", "12.345.678/0001-90", enderecoEmpresa);

empresa.telefones.add(telefoneEmpresa1);
empresa.telefones.add(telefoneEmpresa2);

const enderecoCliente1 = new Endereco("Rio de Janeiro", "Rio de Janeiro", "Rua das Laranjeiras", "101");
const cliente1 = new Cliente("João Silva", "123.456.789-01", enderecoCliente1);
cliente1.telefones.add(new Telefone("21", "998877661"));
cliente1.telefones.add(new Telefone("21", "991122331"));
empresa.clientes.add(cliente1);

const enderecoCliente2 = new Endereco("Minas Gerais", "Belo Horizonte", "Avenida Afonso Pena", "202");
const cliente2 = new Cliente("Maria Souza", "123.456.789-02", enderecoCliente2);
cliente2.telefones.add(new Telefone("31", "998877662"));
cliente2.telefones.add(new Telefone("31", "991122332"));
empresa.clientes.add(cliente2);

const enderecoCliente3 = new Endereco("Paraná", "Curitiba", "Rua XV de Novembro", "303");
const cliente3 = new Cliente("Pedro Santos", "123.456.789-03", enderecoCliente3);
cliente3.telefones.add(new Telefone("41", "998877663"));
cliente3.telefones.add(new Telefone("41", "991122333"));
empresa.clientes.add(cliente3);

const enderecoCliente4 = new Endereco("Bahia", "Salvador", "Avenida Sete de Setembro", "404");
const cliente4 = new Cliente("Ana Oliveira", "123.456.789-04", enderecoCliente4);
cliente4.telefones.add(new Telefone("71", "998877664"));
cliente4.telefones.add(new Telefone("71", "991122334"));
empresa.clientes.add(cliente4);

const enderecoCliente5 = new Endereco("Rio Grande do Sul", "Porto Alegre", "Avenida Borges de Medeiros", "505");
const cliente5 = new Cliente("Carlos Lima", "123.456.789-05", enderecoCliente5);
cliente5.telefones.add(new Telefone("51", "998877665"));
cliente5.telefones.add(new Telefone("51", "991122335"));
empresa.clientes.add(cliente5);

console.log(empresa.mostrarDetalhes());
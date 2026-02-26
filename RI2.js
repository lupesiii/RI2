/** biome-ignore-all lint/style/useTemplate: <SIM> */
function TelefoneCelular(ddd, numero) {
	let _ddd = ddd;
	let _numero = numero;
	Object.defineProperty(this, "colocarDDD", {
		set: (novoDDD) => {
			_ddd = novoDDD;
		},
	});
	Object.defineProperty(this, "mostrarDDD", {
		get: () => "DDD: " + _ddd,
	});
	Object.defineProperty(this, "colocarNumero", {
		set: (novoNumero) => {
			_numero = novoNumero;
		},
	});
	Object.defineProperty(this, "mostrarNumero", {
		get: () => "Número: " + _numero,
	});
	Object.defineProperty(this, "detalhes", {
		get: () => {
			return (
				"---------------------" +
				"\n" +
				"Telefone: " +
				"\n" +
				"DDD: " +
				_ddd +
				"\n" +
				"Número: " +
				_numero +
				"\n" +
				"---------------------"
			);
		},
	});
}

function Endereco(estado, cidade, rua, numero) {
	let _estado = estado;
	let _cidade = cidade;
	let _rua = rua;
	let _numero = numero;
	Object.defineProperty(this, "colocarEstado", {
		set: (novoEstado) => {
			_estado = novoEstado;
		},
	});
	Object.defineProperty(this, "mostrarEstado", {
		get: () => "Estado: " + _estado.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarEstadoMinusculo", {
		get: () => "Estado: " + _estado.toLowerCase(),
	});
	Object.defineProperty(this, "colocarCidade", {
		set: (novaCidade) => {
			_cidade = novaCidade;
		},
	});
	Object.defineProperty(this, "mostrarCidade", {
		get: () => "Cidade: " + _cidade.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarCidadeMinusculo", {
		get: () => "Cidade: " + _cidade.toLowerCase(),
	});
	Object.defineProperty(this, "colocarRua", {
		set: (novaRua) => {
			_rua = novaRua;
		},
	});
	Object.defineProperty(this, "mostarRua", {
		get: () => "Rua: " + _rua.toUpperCase(),
	});
	Object.defineProperty(this, "mostarRuaMinusculo", {
		get: () => "Rua: " + _rua.toLowerCase(),
	});
	Object.defineProperty(this, "colocarNumero", {
		set: (novoNumero) => {
			_numero = novoNumero;
		},
	});
	Object.defineProperty(this, "mostrarNumero", {
		get: () => "Número: " + _numero,
	});
	Object.defineProperty(this, "detalhes", {
		get: () => {
			return (
				"---------------------" +
				"\n" +
				"Endereço: " +
				"\n" +
				"Estado: " +
				_estado +
				"\n" +
				"Cidade: " +
				_cidade +
				"\n" +
				"Rua: " +
				_rua +
				"\n" +
				"Número: " +
				_numero +
				"\n" +
				"---------------------"
			);
		},
	});
}

function Cliente(nome, telefoneCelular, email, endereco) {
	let _nome = nome;
	let _telefoneCelular = telefoneCelular;
	let _email = email;
	let _endereco = endereco;
	Object.defineProperty(this, "colocarNome", {
		set: (novoNome) => {
			_nome = novoNome;
		},
	});
	Object.defineProperty(this, "mostrarNomeMaiusculo", {
		get: () => _nome.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarNomeMinusculo", {
		get: () => _nome.toLowerCase(),
	});
	Object.defineProperty(this, "colocarTelefone", {
		set: (novoTelefone) => {
			_telefoneCelular = novoTelefone;
		},
	});
	Object.defineProperty(this, "mostrarTelefone", {
		get: () => _telefoneCelular,
	});
	Object.defineProperty(this, "colocarEmail", {
		set: (novoEmail) => {
			_email = novoEmail;
		},
	});
	Object.defineProperty(this, "emailMaiusculo", {
		get: () => _email.toUpperCase(),
	});

	Object.defineProperty(this, "emailMinusculo", {
		get: () => _email.toLowerCase(),
	});
	Object.defineProperty(this, "colocarEndereco", {
		set: (novoEndereco) => {
			_endereco = novoEndereco;
		},
	});
	Object.defineProperty(this, "enderecoMaiusculo", {
		get: () => _endereco.toUpperCase(),
	});
	Object.defineProperty(this, "easteregg", {
		get: () => "lupesi5566",
	});
	Object.defineProperty(this, "enderecoMinusculo", {
		get: () => _endereco.toLowerCase(),
	});
	Object.defineProperty(this, "detalhes", {
		get: () => {
			return (
				"---------------------" +
				"\n" +
				"Informações do Cliente: " +
				"\n" +
				_nome +
				"\n" +
				_telefoneCelular.detalhes +
				"\n" +
				_endereco.detalhes
			);
		},
	});
}

const telefone = new TelefoneCelular("12", "981614232");
const endereco = new Endereco("SP", "São José dos Campos", "Av. JK", "770");
const cliente1 = new Cliente(
	"Lucas Silva e Pereira",
	telefone,
	"lucas@gmail.com",
	endereco,
);
const cliente2 = new Cliente("Ana Souza", telefone, "ana@gmail.com", endereco);
const cliente3 = new Cliente(
	"Bruno Almeida",
	telefone,
	"bruno@gmail.com",
	endereco,
);

const listaClientes = [cliente1, cliente2, cliente3];

function ordenaClienteNome(arrayClientes) {
	const listaClientesOrdenada = [...arrayClientes];
	listaClientesOrdenada.sort((a, b) => {
		if (a.mostrarNomeMinusculo < b.mostrarNomeMinusculo) return -1;
		if (a.mostrarNomeMinusculo > b.mostrarNomeMinusculo) return 1;
		return 0;
	});
	return listaClientesOrdenada;
}

const clientesOrdenados = ordenaClienteNome(listaClientes);

clientesOrdenados.forEach((c) => console.log(c.mostrarNomeMinusculo));
console.log(cliente1.easteregg);

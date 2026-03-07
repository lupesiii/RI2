/** biome-ignore-all lint/style/useTemplate: <SIM> */
function TelefoneCelular(ddd, numero) {
	let _ddd = ddd;
	let _numero = numero;
	Object.defineProperty(this, "ddd", {
		get: () => "DDD: " + _ddd,

		set: (novoDDD) => {
			_ddd = novoDDD;
		},
	});
	Object.defineProperty(this, "numero", {
		get: () => "Número: " + _numero,

		set: (novoNumero) => {
			_numero = novoNumero;
		},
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
	Object.defineProperty(this, "estado", {
		get: () => "Estado: " + _estado,
		set: (novoEstado) => {
			_estado = novoEstado;
		},
	});
	Object.defineProperty(this, "mostrarEstadoUpper", {
		get: () => "Estado: " + _estado.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarEstadoLower", {
		get: () => "Estado: " + _estado.toLowerCase(),
	});
	Object.defineProperty(this, "cidade", {
		get: () => "Cidade: " + _cidade,
		set: (novaCidade) => {
			_cidade = novaCidade;
		},
	});
	Object.defineProperty(this, "mostrarCidadeUpper", {
		get: () => "Cidade: " + _cidade.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarCidadeLower", {
		get: () => "Cidade: " + _cidade.toLowerCase(),
	});
	Object.defineProperty(this, "rua", {
		get: () => "Rua: " + _rua,
		set: (novaRua) => {
			_rua = novaRua;
		},
	});
	Object.defineProperty(this, "mostarRuaUpper", {
		get: () => "Rua: " + _rua.toUpperCase(),
	});
	Object.defineProperty(this, "mostarRuaLower", {
		get: () => "Rua: " + _rua.toLowerCase(),
	});
	Object.defineProperty(this, "numero", {
		get: () => "Número: " + _numero,
		set: (novoNumero) => {
			_numero = novoNumero;
		},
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
	Object.defineProperty(this, "nome", {
		get: () => _nome,
		set: (novoNome) => {
			_nome = novoNome;
		},
	});
	Object.defineProperty(this, "mostrarNomeUpper", {
		get: () => _nome.toUpperCase(),
	});
	Object.defineProperty(this, "mostrarNomeLower", {
		get: () => _nome.toLowerCase(),
	});
	Object.defineProperty(this, "telefone", {
		get: () => _telefoneCelular.detalhes,
		set: (novoTelefone) => {
			_telefoneCelular = novoTelefone;
		},
	});
	Object.defineProperty(this, "email", {
		get: () => _email,
		set: (novoEmail) => {
			_email = novoEmail;
		},
	});
	Object.defineProperty(this, "emailUpper", {
		get: () => _email.toUpperCase(),
	});

	Object.defineProperty(this, "emailLower", {
		get: () => _email.toLowerCase(),
	});
	Object.defineProperty(this, "endereco", {
		get: () => _endereco.detalhes,
		set: (novoEndereco) => {
			_endereco = novoEndereco;
		},
	});
	Object.defineProperty(this, "enderecoUpper", {
		get: () => _endereco.toUpperCase(),
	});
	Object.defineProperty(this, "enderecoLower", {
		get: () => _endereco.toLowerCase(),
	});
	Object.defineProperty(this, "easteregg", {
		get: () => "lupesi5566",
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
		if (a.mostrarNomeLower < b.mostrarNomeLower) return -1;
		if (a.mostrarNomeLower > b.mostrarNomeLower) return 1;
		return 0;
	});
	return listaClientesOrdenada;
}

const clientesOrdenados = ordenaClienteNome(listaClientes);

clientesOrdenados.forEach((c) => {
	console.log(c.mostrarNomeLower);
});
console.log(cliente1.easteregg);

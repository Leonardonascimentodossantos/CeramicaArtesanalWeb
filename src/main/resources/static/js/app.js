
const $ = (selector, parent = document) => parent.querySelector(selector);

function initLogin() {
    const form = $('#loginForm');
    if (!form)
        return;

    $('#togglePassword')?.addEventListener('click', () => {
        const input = $('#senha');
        input.type = input.type === 'password' ? 'text' : 'password';
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        const usuario = $('#usuario');
        const senha = $('#senha');
        let valid = true;

        $('#usuarioErro').textContent = '';
        $('#senhaErro').textContent = '';

        if (usuario.value.trim().length < 3) {
            $('#usuarioErro').textContent = 'Informe o usuário com pelo menos 3 caracteres.';
            valid = false;
        }

        if (senha.value.length < 6) {
            $('#senhaErro').textContent = 'A senha deve ter pelo menos 6 caracteres.';
            valid = false;
        }

        if (valid) {
            localStorage.setItem('usuarioCeramica', usuario.value.trim());
            window.location.href = 'pages/dashboard.html';
        }
    });
}

function initShell() {
    const name = localStorage.getItem('usuarioCeramica') || 'Leonardo';
    const userName = $('#userName');

    if (userName)
        userName.textContent = name;

    $('#logout')?.addEventListener('click', event => {
        event.preventDefault();
        localStorage.removeItem('usuarioCeramica');
        window.location.href = '../index.html';
    });

    initSearch();
    initModal();
    initProdutos();
    initVendas();
}

function initSearch() {
    const search = $('#searchInput');
    if (!search)
        return;

    search.addEventListener('input', () => {
        const term = search.value.trim().toLowerCase();

        document.querySelectorAll('tbody tr').forEach(row => {
            row.hidden = !row.textContent.toLowerCase().includes(term);
        });
    });
}

// CLIENTES

async function carregarClientes() {
    const tabela = $('table tbody');
    if (!tabela || !$('#cadastroForm'))
        return;

    try {
        const resposta = await fetch('/api/clientes');
        if (!resposta.ok)
            throw new Error();

        const clientes = await resposta.json();
        tabela.replaceChildren();

        clientes.forEach(cliente => {
            const linha = document.createElement('tr');

            const nome = document.createElement('td');
            nome.textContent = cliente.nome;

            const email = document.createElement('td');
            email.textContent = cliente.email || '';

            linha.append(nome, email);
            tabela.appendChild(linha);
        });
    } catch (erro) {
        console.error(erro);
        tabela.innerHTML = '<tr><td colspan="2">Erro ao carregar clientes.</td></tr>';
    }
}

// CADASTRO DE CLIENTES

function initModal() {
    const backdrop = $('#modalBackdrop');
    const openButton = $('#openModal');
    const closeButton = $('#closeModal');
    const cancelButton = $('#cancelModal');
    const form = $('#cadastroForm');

    if (!backdrop || !form || !$('#nomeCliente'))
        return;

    openButton?.addEventListener('click', () => backdrop.classList.add('open'));

    [closeButton, cancelButton].forEach(button => {
        button?.addEventListener('click', () => backdrop.classList.remove('open'));
    });

    backdrop.addEventListener('click', event => {
        if (event.target === backdrop)
            backdrop.classList.remove('open');
    });

    carregarClientes();

    form.addEventListener('submit', async event => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const alertBox = $('#formSuccess');
        alertBox.hidden = false;
        alertBox.textContent = 'Salvando cliente...';

        try {
            const resposta = await fetch('/api/clientes', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    nome: $('#nomeCliente').value.trim(),
                    email: $('#emailCliente').value.trim()
                })
            });

            if (!resposta.ok)
                throw new Error();

            await resposta.json();
            alertBox.textContent = 'Cliente cadastrado com sucesso!';

            await carregarClientes();

            setTimeout(() => {
                backdrop.classList.remove('open');
                form.reset();
                alertBox.hidden = true;
            }, 1000);

        } catch (erro) {
            console.error(erro);
            alertBox.textContent = 'Erro ao cadastrar cliente.';
        }
    });
}

// PRODUTOS

async function initProdutos() {
    const tabela = $('#produtosTabela');
    if (!tabela)
        return;

    const formulario = $('#produtoForm');
    const backdrop = $('#modalBackdrop');
    const mensagem = $('#produtoMensagem');

    $('#openModal')?.addEventListener('click', () => backdrop.classList.add('open'));

    ['closeModal', 'cancelModal'].forEach(id => {
        $('#' + id)?.addEventListener('click', () => backdrop.classList.remove('open'));
    });

    backdrop?.addEventListener('click', event => {
        if (event.target === backdrop)
            backdrop.classList.remove('open');
    });

    async function carregarOpcoes(url, campo, nomeCampo) {
        const resposta = await fetch(url);
        if (!resposta.ok)
            throw new Error('Erro ao carregar opções.');

        const dados = await resposta.json();
        const select = $('#' + campo);

        dados.forEach(item => {
            const opcao = document.createElement('option');
            opcao.value = item.id;
            opcao.textContent = item[nomeCampo];
            select.appendChild(opcao);
        });
    }

    async function carregarProdutos() {
        const resposta = await fetch('/api/produtos');
        if (!resposta.ok)
            throw new Error('Erro ao carregar produtos.');

        const produtos = await resposta.json();
        tabela.replaceChildren();

        produtos.forEach(produto => {
            const linha = document.createElement('tr');

            [
                produto.nome,
                Number(produto.preco).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                }),
                produto.quantidade,
                produto.cor,
                produto.peso
            ].forEach(valor => {
                const celula = document.createElement('td');
                celula.textContent = valor ?? '';
                linha.appendChild(celula);
            });

            tabela.appendChild(linha);
        });
    }

    try {
        await Promise.all([
            carregarOpcoes('/api/produtos/categorias', 'categoriaId', 'tipo'),
            carregarOpcoes('/api/produtos/artistas', 'artistaId', 'nome'),
            carregarProdutos()
        ]);
    } catch (erro) {
        console.error(erro);
        tabela.innerHTML = '<tr><td colspan="5">Erro ao carregar produtos ou opções.</td></tr>';
    }

    formulario?.addEventListener('submit', async event => {
        event.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        mensagem.hidden = false;
        mensagem.textContent = 'Salvando produto...';

        try {
            const resposta = await fetch('/api/produtos', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    nome: $('#nomeProduto').value.trim(),
                    preco: Number($('#preco').value),
                    quantidade: Number($('#quantidade').value),
                    cor: $('#cor').value.trim(),
                    peso: Number($('#peso').value),
                    descricao: $('#descricao').value.trim(),
                    categoriaId: Number($('#categoriaId').value),
                    artistaId: Number($('#artistaId').value)
                })
            });

            if (!resposta.ok)
                throw new Error();

            mensagem.textContent = 'Produto cadastrado com sucesso!';
            await carregarProdutos();

            setTimeout(() => {
                backdrop.classList.remove('open');
                formulario.reset();
                mensagem.hidden = true;
            }, 1000);

        } catch (erro) {
            console.error(erro);
            mensagem.textContent = 'Erro ao cadastrar produto. Verifique os dados.';
        }
    });
}


async function initVendas() {
    const tabela = $('#vendasTabela');
    const formulario = $('#vendaForm');

    if (!tabela || !formulario)
        return;

    const backdrop = $('#modalBackdrop');
    const mensagem = $('#vendaMensagem');

    $('#openModal')?.addEventListener('click', () => {
        backdrop.classList.add('open');
    });

    ['closeModal', 'cancelModal'].forEach(id => {
        $('#' + id)?.addEventListener('click', () => {
            backdrop.classList.remove('open');
        });
    });

    backdrop.addEventListener('click', event => {
        if (event.target === backdrop) {
            backdrop.classList.remove('open');
        }
    });

    async function carregarClientesVenda() {
        const resposta = await fetch('/api/clientes');
        if (!resposta.ok)
            throw new Error();

        const clientes = await resposta.json();
        const select = $('#clienteVenda');

        clientes.forEach(cliente => {
            const opcao = document.createElement('option');
            opcao.value = cliente.id;
            opcao.textContent = cliente.nome;
            select.appendChild(opcao);
        });
    }

    async function carregarProdutosVenda() {
        const resposta = await fetch('/api/produtos');
        if (!resposta.ok)
            throw new Error();

        const produtos = await resposta.json();
        const select = $('#produtoVenda');

        produtos.forEach(produto => {
            const opcao = document.createElement('option');
            opcao.value = produto.id;
            opcao.textContent =
                    `${produto.nome} - Estoque: ${produto.quantidade}`;
            select.appendChild(opcao);
        });
    }

    async function carregarVendas() {
        const resposta = await fetch('/api/vendas');
        if (!resposta.ok)
            throw new Error();

        const vendas = await resposta.json();
        tabela.replaceChildren();

        vendas.forEach(venda => {
            const linha = document.createElement('tr');

            const data = venda.data
                    ? new Date(venda.data).toLocaleDateString('pt-BR')
                    : '';

            const total = Number(venda.total || 0).toLocaleString(
                    'pt-BR',
                    {style: 'currency', currency: 'BRL'}
            );

            [
                '#' + venda.id,
                venda.cliente,
                data,
                venda.pagamento,
                total
            ].forEach(valor => {
                const celula = document.createElement('td');
                celula.textContent = valor ?? '';
                linha.appendChild(celula);
            });

            tabela.appendChild(linha);
        });
    }

    try {
        await Promise.all([
            carregarClientesVenda(),
            carregarProdutosVenda(),
            carregarVendas()
        ]);
    } catch (erro) {
        console.error(erro);
        tabela.innerHTML =
                '<tr><td colspan="5">Erro ao carregar vendas.</td></tr>';
    }

    formulario.addEventListener('submit', async event => {
        event.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        mensagem.hidden = false;
        mensagem.textContent = 'Registrando venda...';

        try {
            const resposta = await fetch('/api/vendas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    clienteId: Number($('#clienteVenda').value),
                    produtoId: Number($('#produtoVenda').value),
                    pagamento: $('#pagamento').value,
                    quantidade: Number($('#quantidadeVenda').value)
                })
            });

            if (!resposta.ok) {
                throw new Error(await resposta.text());
            }

            mensagem.textContent = 'Venda registrada com sucesso!';

            await Promise.all([
                carregarVendas(),
                carregarProdutosVenda()
            ]);

            setTimeout(() => {
                backdrop.classList.remove('open');
                formulario.reset();
                mensagem.hidden = true;
            }, 1200);

        } catch (erro) {
            console.error(erro);
            mensagem.textContent =
                    'Erro ao registrar venda. Verifique o estoque e os dados.';
        }
    });
}

initLogin();
initShell();

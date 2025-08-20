import db from "../models/index.js";

export const registrar = async (req, res) => {
    try {
        const { nome, email, senha, placa } = req.body;

        const novoUsuario = await db.User.create({ nome, email, senha, placa });

        res.status(201).json({
            mensagem: 'Usuário criado com sucesso',
            usuario: novoUsuario
        });
    } catch (err) {
        res.status(400).json({
            erro: 'Erro ao criar usuário',
            detalhes: err.message
        });
    }
};

export const login = async (req, res) => {
    const { email, senha } = req.body;

    try {
        const usuario = await db.User.findOne({ where: { email } });

        if (!usuario) {
            return res.status(404).json({ erro: 'Credênciais inválidas' });
        }

        if (usuario.senha !== senha) {
            return res.status(401).json({ erro: 'Credênciais inválidas' });
        }

        res.json({
            mensagem: 'Login bem-sucedido',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                placa: usuario.placa
            }
        });
    } catch (err) {
        console.error('Erro no login:', err);
        res.status(500).json({
            erro: 'Erro interno do servidor',
            detalhes: err.message
        });
    }
};
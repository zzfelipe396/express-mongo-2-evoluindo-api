import NaoEncontrado from "../erros/NaoEncontrado.js";
import { livros } from "../models/index.js";

class LivroController {
    static async listarLivros(req, res, next) {
        try {
            const listaLivros = await livros.find({});
            res.status(200).json(listaLivros);
        } catch (erro) {
            next(erro);
        }
    };

    static async listarLivroPorId(req, res, next) {
        try {
            const id = req.params.id;

            const livroResultado = await livros.findById(id)
                .populate("autor", "nome")
                .populate("editora", "nome")
                .exec();
            
            if (livroResultado !== null) {
                res.status(200).json(livroResultado);
            } else {
                next(new NaoEncontrado("Id do Livro não localizado."));
            }
        } catch (erro) {
            next(erro);
        }
    };

    static cadastrarLivro = async (req, res, next) => {
        try {
            let novoLivro = new livros(req.body);

            const livroResultado = await novoLivro.save();

            res.status(201).send(livroResultado.toJSON());
        } catch (erro) {
            next(erro);
        }
    };

    static async atualizarLivro(req, res, next) {
        try {
            const id = req.params.id;
            const livroResultado = await livros.findByIdAndUpdate(id, {$set: req.body});

            if (livroResultado !== null) {
                res.status(200).json({ message: "Livro atualizado com sucesso" });
            } else {
                next(new NaoEncontrado("Id do Livro não localizado."));
            }
        } catch (erro) {
            next(erro);
        }
    };

    static async deletarLivro(req, res, next) {
        try {
            const id = req.params.id;
            
            const livroResultado = await livros.findByIdAndDelete(id);

            if (livroResultado !== null) {
                res.status(200).json({ message: "Livro removido com sucesso" });
            } else {
                next(new NaoEncontrado("Id do Livro não localizado."));
            }
        } catch (erro) {
            next(erro);
        }
    };

    static listarLivrosPorFiltro = async (req, res, next) => {
        try {
            const { editora, titulo } = req.query;

            const busca = {};

            if (editora) busca.editora = editora;
            if (titulo) busca.titulo = { $regex: titulo, $options: "i" };

            const livroResultado = await livros.find(busca);

            res.status(200).send(livroResultado);
        } catch (erro) {
            next(erro);
        }
    };
};

export default LivroController;
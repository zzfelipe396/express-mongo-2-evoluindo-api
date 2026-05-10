import NaoEncontrado from "../erros/NaoEncontrado.js";
import { autores } from "../models/index.js";

class AutorController {
    static async listarAutores(req, res, next) {
        try {
            const autoresResultado = autores.find();

            req.resultado = autoresResultado;   
            next();
        } catch (erro) {
            next(erro);
        }
    };

    static async listarAutorPorId(req, res, next) {
        try {
            const id = req.params.id;
            const autorResultado = await autores.findById(id);
            
            if (autorResultado !== null) {
                res.status(200).json(autorResultado);
            } else {
                next(new NaoEncontrado("Id do Autor não localizado."));
            }
        } catch (erro) {
            next(erro);
        }
    };

    static async cadastrarAutor(req, res, next) {
        try {
            const novoAutor = await autores.create(req.body);
            res.status(201).json({message: "autor criado com sucesso", autor: novoAutor});
        } catch (erro) {
            next(erro);
        }
    };

    static atualizarAutor = async (req, res, next) => {
        try {
        const id = req.params.id;

        const autorResultado = await autores.findByIdAndUpdate(id, {$set: req.body});

        if (autorResultado !== null) {
            res.status(200).send({message: "Autor atualizado com sucesso"});
        } else {
            next(new NaoEncontrado("Id do Autor não localizado."));
        }

        } catch (erro) {
        next(erro);
        }
    };

    static excluirAutor = async (req, res, next) => {
        try {
        const id = req.params.id;

        const autorResultado = await autores.findByIdAndDelete(id);

        if (autorResultado !== null) {
            res.status(200).send({message: "Autor removido com sucesso"});
        } else {
            next(new NaoEncontrado("Id do Autor não localizado."));
        }
        } catch (erro) {
        next(erro);
        }
    };
};

export default AutorController;
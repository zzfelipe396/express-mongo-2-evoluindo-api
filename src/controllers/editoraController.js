import { editoras } from "../models/index.js";

class EditoraController {
    static async listarEditoras(req, res, next) {
        try {
            const listaEditoras = await editoras.find({});
            res.status(200).json(listaEditoras);
        } catch (erro) {
            next(erro);
        }
    };

    static async listarEditoraPorId(req, res, next) {
        try {
            const id = req.params.id;
            const buscarEditora = await editoras.findById(id);
            res.status(200).json(buscarEditora);
        } catch (erro) {
            next(erro);
        }
    };

    static async cadastrarEditora(req, res, next) {
        try {
            const novaEditora = await editoras.create(req.body);
            res.status(201).json({message: "editora criada com sucesso", editora: novaEditora});
        } catch (erro) {
            next(erro);
        }
    };

    static async atualizarEditora(req, res, next) {
        try {
            const id = req.params.id;
            await editoras.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: "editora atualizada com sucesso" });
        } catch (erro) {
            next(erro);
        }
    };

    static async deletarEditora(req, res, next) {
        try {
            const id = req.params.id;
            await editoras.findByIdAndDelete(id);
            res.status(200).json({ message: "editora deletada com sucesso" });
        } catch (erro) {
            next(erro);
        }
    };
};

export default EditoraController;
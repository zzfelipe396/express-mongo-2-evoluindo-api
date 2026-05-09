class ErroBase extends Error {
    constructor(mensagem = "Erro interno do servidor", statusCode = 500) {
        super();
        this.message = mensagem;
        this.statusCode = statusCode;
    }

    enviarResposta(res) {
        res.status(this.statusCode).send({
            mensagem: this.message,
            status: this.statusCode
        });
    }

}

export default ErroBase;
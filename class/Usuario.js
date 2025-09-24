class Usuario {
    #nome
    #email
    #cpf
    constructor(nome, email, cpf) {
        this.#nome = nome
        this.#email = email
        this.#cpf = cpf
    }

    get nome() {
        return this.#nome
    }

    get email() {
        return this.#email
    }

    get cpf() {
        return this.#cpf
    }
}

module.exports = Usuario
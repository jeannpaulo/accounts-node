const inquirer = require('inquirer')
const chalk = require('chalk')

//operacoes
const criarConta = require('./criarconta.js')
const exibirsaldo = require('./saldo.js')
const efetuarDeposito = require('./deposito.js')

const fs = require('fs')
console.log('Iniciamos o Accounts')

operacao()

function operacao () {
    inquirer.prompt([
        {
            type: 'list',
            name: 'acao',
            message: 'o que voce deseja fazer ?',
            choices: ['nova conta', 'Saldo', 'Depositar', 'Sacar', 'Sair'],
        },
    ]).then((answers) => {
        const acao = answers.acao
        if (acao === 'nova conta') {
            console.log('Vamos criar uma nova conta!')
            criarConta(operacao)
        } 
        else if (acao === 'Saldo') {
            console.log('Vamos exibir o seu saldo')
            exibirsaldo(operacao)
        } 
        else if (acao === 'Depositar') {
            console.log('Deposito na conta')
            efetuarDeposito(operacao)
        }
        else if (acao === 'Sacar') {

        }
        else if (acao === 'Sair') {
            console.log('Obrigado, Saindo Do programa agora !')
            process.exit()
        }
    }).catch((err) => console.log(err))
}


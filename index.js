const inquirer = require('inquirer')
const chalk = require('chalk')

//operacoes
const criarConta = require('./criarconta.js')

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
        console.log(`${answers.acao}`)
        const acao = answers.acao
        if (acao === 'nova conta') {
            console.log('Vamos criar uma nova conta!')
            criarConta(operacao)
        } 
        else if (acao === 'Saldo') {

        } 
        else if (acao === 'Depositar') {

        }
        else if (acao === 'Sacar') {

        }
        else if (acao === 'Sair') {
            console.log('Obrigado, Saindo Do programa agora !')
            process.exit()
        }
    }).catch((err) => console.log(err))
}


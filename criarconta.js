const fs = require('fs')
const chalk = require('chalk')
const inquirer = require('inquirer')
const index = require('./index.js')

function criarConta(voltarMenu) {
    console.log(chalk.green('Defina as opções da sua conta a seguir:'))
    
    inquirer.prompt([
        {
            name: 'usuario',
            message: 'Qual  nome para a sua conta? '
        },
    ]).then((answers) => {
            const nome = answers.usuario;

            if (!nome) {
                console.log(chalk.green('Por favor digite um nome'))
                return criarConta(voltarMenu)
            } else if (fs.existsSync(`${nome}.json`)) {
                console.log ('ja existe esse nome, escolha outro')
                return criarConta(voltarMenu)

            } 
            novaconta(nome)
            console.log(chalk.green(`Usuario criado no nome de ${nome}`))
            voltarMenu()

        }).catch((err) => console.log(err))
    // Aqui você pode iniciar um novo prompt para pedir o nome da conta, etc.
}


function novaconta (nomedaconta) {
    const conta = {
        nome: nomedaconta,
        saldo: 0
    }
    const jsonContent = JSON.stringify(conta, null, 2)
    
    fs.writeFileSync(`${nomedaconta}.json`, jsonContent, (err) => {
        if (err) {
            console.log(err)
        }
    })
}





// Esta linha é a mais importante!
module.exports = criarConta
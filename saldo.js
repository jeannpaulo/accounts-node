const fs = require('fs')
const chalk = require('chalk')
const inquirer = require('inquirer')

function exibirsaldo(voltarMenu){
    inquirer.prompt([
            {
                name: 'usuario',
                message: 'Qual  nome da sua conta?'
            },
        ]).then((answers) => {
                const nome = answers.usuario;
    
                if (!nome || nome.trim() === '') {
                    console.log(chalk.green('Por favor digite um nome'))
                    return exibirsaldo(voltarMenu)
                } else if (!fs.existsSync(`${nome}.json`)) {
                    console.log (chalk.red('Não encontramos a conta com esse nome'))
                    return exibirsaldo(voltarMenu)
    
                } 
                const data = fs.readFileSync(`${nome}.json`, { encoding: 'utf8', flag: 'r' });
                const contaData = JSON.parse(data)
                console.log(chalk.green(`seu saldo é de: R$ ${contaData.saldo}`))
                voltarMenu()
                            
            }).catch((err) => console.log(err))
}














module.exports = exibirsaldo
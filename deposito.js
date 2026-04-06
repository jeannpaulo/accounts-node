const fs = require('fs')
const chalk = require('chalk')
const inquirer = require('inquirer')


function efetuarDeposito(voltarMenu) {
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
                    inquirer.prompt([
                {
                    name: 'valor',
                    message: 'Qual valor deseja depositar ?'
                },
                ]).then((answers) => {
                    const deposito = answers.valor;
                    adicionarValor(nome, deposito)
                                
                }).catch((err) => console.log(err))
    }

            )}

function adicionarValor (nome, valorDeposito, voltarMenu) {
    const data = fs.readFileSync(`${nome}.json`, { encoding: 'utf-8', flag: 'r'})
    const contaData = JSON.parse(data);

    if(!valorDeposito || isNaN(valorDeposito)) {
        console.log(chalk.red('Valor Inválido'))
        return efetuarDeposito(voltarMenu);
    }
    contaData.saldo = parseFloat(contaData.saldo) + parseFloat(valorDeposito);
    fs.writeFileSync(
        `${nome}.json`, 
        JSON.stringify(contaData, null, 2), // Transforma o objeto com saldo novo em texto
        'utf8'
    )

    console.log(chalk.green(`Sucesso! Foi depositado R$ ${valorDeposito} na conta de ${nome}.`))
}


module.exports = efetuarDeposito
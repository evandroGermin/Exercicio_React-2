import React, { useState } from 'react'

const Dados = () => {

//variavel de estado (React reconhece e atualiza a tela)
const[contador, Setcontador] = useState(0);
const[nome, Setnome] = useState('Maria');
const[numero, Setnumero] = useState(10);



//outro numero = anotherNumber


  return (
    <div>
        <div>
            <h3>Exercício 1 – Contador Simples</h3>
            <p>Valor: {contador}</p>

            <button onClick={() => Setcontador(contador + 1)}>
            Adicionar
            </button>
        </div>

        <div>
            <h3>Exercício 2 – Alterando Nome</h3>
            <p>Valor: {nome}</p>

            <button onClick={() => Setnome('João')}>
            Adicionar
            </button>
        </div>

        <div>
            <h3>Desafio Extra</h3>
             <p>Valor: {numero}</p>

            <button onClick={() => Setnumero(numero + 5)}>
            Adicionar
            </button>

             <button onClick={() => {
            if (numero >= 5) {
            Setnumero(numero - 5)}}}>
            Remover</button>
        </div>
    </div>
  )
}

export default Dados
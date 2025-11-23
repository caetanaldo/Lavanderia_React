import { useState } from "react"
import CardServicos from '../components/CardServicos'
import './Home.css'

export default function Home(){

    const [tipoRoupa, setTipoRoupa] = useState("");
    const [quantidade, setQuantidade] = useState(1);
    const [resultado, setResultado] = useState("");

    function calcular(){

        let preco = 0;

        //CASE

        switch(tipoRoupa){

            case "camiseta":
                preco = 5
                break;

            case "calca":
                preco = 8
                break;

            case "toalha":
                preco = 6
                break;

            default:
                preco=0;
        }

        //LOOP

        let total = 0;

        for(let i = 0; i < quantidade; i++){
            total += preco
        }

        if(total === 0){
            setResultado("Selecione um tipo de roupa.");
            return;
        }

        //DESCONTO

        let desconto = 0;

        if(quantidade > 5){
            desconto = total * 0.05;
            total = total - desconto;
        }

        //MOSTRAR MENSAGEM
        if(desconto > 0){
            setResultado(`Total com desconto: R$ ${total.toFixed(2)} (5% aplicado)`)
        }else{
            setResultado(`Total à pagar: R$ ${total.toFixed(2)}`)
        }

    }

    return(
        <div className="container">
            <h2>Nossos serviços</h2>
            <div className="grid-cards">
                <CardServicos
                    titulo="Camiseta"
                    preco={5}
                    imagem='/src/assets/camiseta.png'
                />

                <CardServicos
                    titulo="Calça"
                    preco={8}
                    imagem='/src/assets/calca.png'
                />

                <CardServicos
                    titulo="Toalha"
                    preco={6}
                    imagem='/src/assets/toalha.png'
                />
            </div>
                <h2>Calcule sua lavagem</h2>
                <label>Tipo de roupa</label>
                <select value={tipoRoupa} onChange={(e)=> setTipoRoupa(e.target.value)}>
                    <option value="">Selecione...</option>
                    <option value="camiseta">Camiseta</option>
                    <option value="calca">Calça</option>
                    <option value="toalha">Toalha</option>
                </select>

                <label>Quantidade</label>
                <input 
                    type="number"
                    min="1"
                    value={quantidade}
                    onChange={(e)=>setQuantidade(Number(e.target.value))}
                />

                <button onClick={calcular}>Calcular</button>

                {resultado && <p className="resultado">{resultado}</p>}
        </div>
    );
}
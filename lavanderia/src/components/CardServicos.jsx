import './CardServicos.css';

export default function CardServicos({titulo, preco, imagem}){

    return(
        <div className='card'>
            <img src={imagem} alt={titulo} />
            <h3>{titulo}</h3>
            <p>a partir de R$ {preco},00</p>
        </div>
    );
}
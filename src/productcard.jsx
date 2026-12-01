function Productcard(props){
    return(
        <div>
            <p>{props.product.name}</p>
            <p>{props.product.price}</p>
            {props.product.stock ? "Disponible" : "Rupture de stock" }

        </div>
    );
}
export default Productcard;


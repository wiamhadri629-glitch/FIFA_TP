function Product(props){
    return(
       <div>
           <h2>{props.nom}</h2>
           <p>{props.prix} DH</p>
       </div>
    );
}
export default Product;
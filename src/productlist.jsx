import Productcard from "./productcard";
function Productlist(){
    const products = [ 
        { id: 1, name: "Clavier", price: 150, stock: true }, 
        { id: 2, name: "Souris", price: 80, stock: true }, 
        { id: 3, name: "Écran", price: 1200, stock: false }, 
        { id: 4, name: "Casque", price: 250, stock: true } 
    ]; 
    return(
        <div>
            {products.map((product) => (
               <Productcard key ={product.id} product={product}/>
            ))}

        </div>
    );
} 
export default Productlist;
function Form(){
    return(
        <div id="form">
            <h1 style={{backgroundColor:"blue", color:"white", padding: "10px"}}>Membership Registration</h1>
            <form>
                <div style ={{display: "flex", gap:"10px"}}>
                    <div style={{display: "flex", flexDirection: "column"}}>
                        <label>first Name</label>
                        <input type="text" required/>  

                    </div>
                    <div  style={{display: "flex", flexDirection: "column"}}>
                        <label>Last Name</label>
                        <input type="text" required/>

                    </div>
                </div>
                <br/> <br/>
                <label>Street Adresse</label>
                <br/>
                <input type="text" required/>
                <br/> <br/>
                <label>Adresse Line 2</label>
                <br/>
                <input type="text"/>
                <br/> <br/>

                <div style={{display:"flex", gap:"10px"}}>
                    <div style={{display:"flex", flexDirection: "column"}}>
                        <label>City</label>
                        <input type="text" required/>

                    </div>
                    <div style={{display:"flex", flexDirection: "column"}}>
                        <label>State</label>
                        <select required defaultValue = "">
                            <option value = ""></option>
                            <option value="Maroc">Maroc</option>
                            <option value="Spain">Spain</option>
                            <option value="france">France</option>
                        </select>

                    </div>
                </div>

                <div style={{display:"flex", gap:"10px"}}>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <label>Zip Code</label>
                        <input type="text" required/>
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <label>Phone Number</label>
                        <input type="tel" required/>   

                    </div>
                </div>
                <br/>

                <label>Email Adresse</label>
                <input type="email" required/>
                <br/> <br/>

                <label>Chose your membership level</label>
                <input type="radio" required  value="bronze" name="namemembership"/>
                Bronze 
                <input type="radio" required value="silver" name="namemembership"/>
                Silver
                <input type="radio" required value="gold" name="namemembership"/>
                Gold
                <input type="radio" required value="Platinum" name="namemembership"/>
                Platinum

                <br/>

                <label>Terms and Condition</label>
                <br/>
                <input type="checkbox" required/>
                I accept the terms and condition 

                <br/> <br/>

                <button type="submit">Envoyer</button>

            
                
            </form>

        </div>

    );
};
export default Form;
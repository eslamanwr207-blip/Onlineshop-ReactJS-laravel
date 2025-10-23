import { useEffect, useState } from 'react';
import axios from 'axios';
import './Cart.css';
import { Link } from 'react-router-dom';

export default function Cart() {
    const [cart, setCart] = useState([]);
    const [email, setEmail] = useState(localStorage.getItem("email"));

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(storedCart);
        
        
    }, []);

    const removeFromCart = (id) => {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const addToOrders = async () => {
        if (cart.length === 0) {
            alert("السلة فارغة، لا يمكن إرسال طلب!");
            return;
        }
    
        const orderData = {
            products: cart.map(item => ({
                user_id: email,
                title: item.title,
                category: item.category_id,
                price: item.price,
                quantity: item.quantity,

            })),
        };
    

        
          
        console.log("📤 إرسال الطلب مع البيانات:", orderData);

        await axios.post('http://127.0.0.1:8000/api/order',orderData)
        .then(({data})=>{
            console.log(data);
            alert("تم إرسال الطلب بنجاح!");

        }).catch(({response})=>{
            if(response.status === 422){
                console.log(response.data.errors);
                
            }else{
                console.log(response.data.message);
            }
        })
    

    };
    
    
    return (

<div style={{textAlign:'center'}} >


                    <div className='products' style={{marginTop:'80px'}} >
                        <div className='product' >
                            {
                                cart.length > 0 &&(
                                    cart.map((ca, key)=>(
                                        <div  key={key} className="minproduct" >
                                            <img src={`http://127.0.0.1:8000/${ca.image}`} />
                                            <h2>{ca.title}</h2>
                                            <div>
                                                <span className="new-price" >{ca.price * ca.quantity}</span>
                                                <span className='new-price' >{ca.price}</span>

                                                <span className='new-price'>{ca.quantity}</span>

                                            </div>
                                            
                                            <button id='delete' className="btn btn-danger" onClick={() => removeFromCart(ca.id)}>
                                                حذف
                                            </button>
                                            
                                            {/* <Link to={'/productdetails/'+ca.id} ><button>اضافة الى السلة</button></Link> */}
                                        </div>
                                    ))
                                )
                            }
                        </div>
                    </div>

                        <button className="btn btn-success" style={{width:'100%', marginTop:'50px',width:'90%'}} onClick={addToOrders}>
                         تأكيد الطلبات
                        </button>





</div>













    );
}

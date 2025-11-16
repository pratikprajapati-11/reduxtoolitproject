import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { add } from '../store/cartSlice';
import { getProducts } from '../store/productSlice';

const Product = () => {
    //  1st way to fetch product from api
    // const [products, getProducts] = useState([]);
    // useEffect(() => {
    //     //api
    //     fetch('https://fakestoreapi.com/products')
    //         .then(data => data.json())
    //         .then(result => getProducts(result))
    // }, [])

    const dispatch = useDispatch();
    // const products = useSelector(state => state.products);
    // const products = useSelector(state => state.products.data); 
    const {data:products,status} = useSelector(state => state.products);

    console.log("Products",status);


    useEffect(()=>{
        //dispatch an action for fetch product 
        dispatch(getProducts());
    },[])

    if(status === 'loading'){
        return <p>Loading...</p>
    }

    if(status === 'error'){
        return <p>Something Went Wrong! Try again later</p>
    }


    
    const addToCart = (product) =>{
        //dispatch an add action
        dispatch(add(product));
    }

    
    const cards = products.map(product => (
        <div className="col-md-3" style={{ marginBottom: '10px' }}>
            <Card key={product.id} className='h-100'>
                <div className='text-center'>
                    <Card.Img variant="top" src={product.image} style={{ width: '100px', height: '130px' }} />
                </div>
                <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>
                        INR : {product.price}
                    </Card.Text>
                </Card.Body>
                <Card.Footer style={{background:'white'}}>
                    <Button variant="primary" onClick={()=>addToCart(product)}>Add To Cart</Button>
                </Card.Footer>
            </Card>
        </div>
    ))

    return (
        <>
            <h1>Product Dashboard</h1>
            <div className='row'>
                {cards}
            </div>

            {/* {JSON.stringify(products)} */}
        </>
    )
}

export default Product
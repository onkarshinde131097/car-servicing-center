import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Header7.css";


const BookDetails = () => {
  const [posts, setPosts] = useState([]);
  const [cart , setCart] = useState([]);
  const [quantity, setQuantity] = useState(0);

//   const handleClick =( item ) =>{
//     console.log(item);
//   }

  const addToCart = (product) =>{
    console.log("We are in AddtoCArt");
    console.log(product);
    setCart([cart,product]);
    product[0]['customer_id'] = 1;//placeholder untill authorisationis in place
    console.log("***************************");
    console.log(product);
    AddBookDetails();
  }

  const handleChange = (e) => {
    // console.log(e.target)
    const { name, value } = e.target;
    setCart({
      ...cart,
      [name]: value,
    })
  }

    cart.Add['quantity',quantity]

    const AddBookDetails = () => {
      console.log("Addbookdetails");
      console.log(cart);
      // const authorr = cart.author;
      // console.log(authorr);
      const body = { author, bookImageURL, book_name, edition, genre, isbn,
        price, publisher,summary,quantity }
        Add
  
      if (cart != null) {
        alert("posted");

        axios
          .post("http://localhost:4000/Routes/AddToCartDetails", body)
          .then((res) => console.log(res))
          .catch((err) => console.log(err))
      } 
      else 
      {
        alert("Invalid Inputs");
      }
    }

    useEffect(() => {
        axios
        .get("http://localhost:4000/Routes/getBookDetails/1234")
        .then((res) => {
            console.log(res);
            setPosts(res.data.data);
            console.log(posts);
        }, console.log("heyy"))
        .catch((err) => {
            console.log(err);
        })
    }, [])


  return (
  
    <div>
    <header >
        <button onClick={event =>  window.location.href='/cart'} >Go To Cart ({cart.length})</button>
    </header>
  
      <div className="a">
        <div className="d" >
          {posts.map((p, index) => (
            <div className="imageURL" key={index}>
              <img width={250} height={250} src={p.bookImageURL} alt="" /><br />
            </div>  
          ))}
          <input className="qtyyy" type="number" placeholder="Quantity" name="quantity" onChange= {(e) =>{setQuantity(e.target.value)}}/>
        </div>
        <div>
          <button className="btn1" onClick={event =>  window.location.href='/cart'}>Buy Now</button>
          <button onClick={() => addToCart(posts)} className="btn2">Add To Cart</button>
        </div>
       
        <div className="c">
          {posts.map((product, idx) => (
            <div className="product" key={idx}>
                {/* <p>ID :{u.isbn}</p> */}
                <h2>{product.book_name}</h2>
                {/* <p><b>Book Name</b> : {u.book_name}</p> */}
                <p>
                  <b> Author</b> : {product.author}
                </p>
                <p>
                  <b>Publisher</b> : {product.publisher}
                </p>
                <p>
                  <b>Price(in Rs)</b> : {product.price}
                </p>
                <p>
                  <b>Genre</b> : {product.genre}
                </p>
                <p className="summary">
                  <b>Summary</b> : {product.summary}
                </p>
                {/* <p>Edition :{u.edition}</p> */}
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default BookDetails;


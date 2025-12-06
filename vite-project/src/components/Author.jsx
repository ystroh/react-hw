//import getBooks from "../data/books/getBooks"
import {getBooks} from "../data/books"
import { useEffect, useState } from "react";

export function Author()
{
     const [books,setBooks]= useState([]);
    useEffect(()=>{
      getBooks().then((data)=>{
        setBooks(data);})
         
         })
    return(
        <p>{books.map(b=> b.author)}  </p>


    )
}

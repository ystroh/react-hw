import { useEffect, useState } from "react";
import {getBooks} from "../data/books";
import { ShowBook } from "./ShowBook";
import { addBook } from '../data/books'
  let count = 100;

export function BookList()
{
    const [books,setBooks]= useState([]);

    const loadBooks = async()=>{
      try{
       getBooks().then((data)=>{
        setBooks(data);})
         
         
      }
      catch{
        console.log('something bad happen', error);

      }
    }


    useEffect(()=>{
     loadBooks();
         })



    const addTheBook = async(event) => {
    event.preventDefault();
    count = count + 1;
    let book = {
      id: count,
      name: event.target.name.value,
      author: event.target.author.value,
      date: event.target.date.value,
      countLend: 0,
      availble: true
    }
   try{ addBook(book).then((data)=>{
      setBooks(data);
    });}
    catch{
      console.log("not succed add book")
    }
    event.target.reset();
  }
    return(
        <div>
         <h1>רשימת ספרים</h1>
        <ul>{books.map( b => <ShowBook key={b.id} book={b} />)}</ul>
              <form action="submit" onSubmit={addTheBook}>
        <h3>הכנסת ספר חדש</h3>
        <label htmlFor="">name</label>
        <input type="text" name='name' />
        <label htmlFor="">author</label>
        <input type="text" name='author' />
        <label htmlFor="">date</label>
        <input type="date" name='date' />
        <button >הוספת ספר</button>
      </form>
        </div>
    )
}
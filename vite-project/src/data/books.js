const books = [{
    id:1,
    name:"kodiel",
    author:"keren ketzen",
    date:'2025-11-7',
    countLend:10,
    availble: true
},
{
    id:2,
    name:"kodiel2",
      author:"keren ketzen",
    date:'1-2-2026',
    countLend:7,
    availble: true
},
{
    id:3,
    name:"kodiel3",
      author:"keren ketzen",
    date:'1-2-2027',
    countLend:6,
    availble: false
},
{
    id:4,
    name:"adama prait",
    author:"maya kaynan",
    date:'1-2-2028',
    countLend:5,
    availble: false
},
]
 export const getBooks = ()=>{
    return new Promise((resolve)=>{
        resolve(books);
    })
}
export const addBook = (book)=>{
    books.push(book);
    return Promise.resolve([...books]);

}
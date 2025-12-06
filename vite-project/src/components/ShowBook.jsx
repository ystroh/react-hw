export function ShowBook(props)
{
    const {book} = props;
    const availble=book.availble;
    let newBook = false;
    const date = new Date();
    const date2= new Date(book.date)
    date.getMonth;
    let count = false;
    if(book.countLend>=10)
        count = true;
    const color= "#61dafbaa"
    if(date2.getDate()+2>=date.getDate())
        newBook=true;

    const alertMassege = ()=>{
        alert("השאלת הספר בוצעה בהצלחה")
    }

    return(
        <li style={count ? {backgroundColor:color}:{}}>
        <h1>{book.name}</h1>


       <p> date:{book.date} </p> 
      <p>numLend:{book.countLend}</p>
       {availble ? <button onClick={alertMassege}>השאלה</button>:""} 
       <br />
       {newBook? "ספר חדש":""}
      </li>
      
    )
}
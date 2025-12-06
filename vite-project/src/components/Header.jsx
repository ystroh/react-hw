export function Header(props){
    const className = 'Programing 14 grade';


    // הוספת איצוב לקומפוננט
    return (<header>
        <h1>{props.string}</h1>
    </header>)
}
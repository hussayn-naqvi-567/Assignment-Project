export function Book(props) {

    return (

        <div className='w-88   place-items-center' >
    <img src={props.bookImage} alt="book" className='w-full h-78'/>
    <h5>{props.bookTitle}</h5>
    <h6>{props.bookAuthor}</h6>
    <div className='flex flex-col place-items-center'>

     <h7>{props.bookPricing}</h7>
     <h8> Shippment: {props.bookshipmment}</h8>
    </div>

    </div>
    )
}

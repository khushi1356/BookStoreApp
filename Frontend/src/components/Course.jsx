import React ,{useState , useEffect} from 'react'
import Cards from './Cards'
import list from '../../public/list.json'
import { Link } from 'react-router-dom' 
import axios from 'axios'


function Course() {
  const [books, setBooks] =useState([])
  useEffect(() => {
    const getBook = async () => {
      try {
        const res= await axios.get('http://localhost:4001/books').then((res)=>{
         console.log(res.data) 
        setBooks(res.data)
      })
                     
      }catch (error) {
        console.log("Error fetching books:", error);  }
    }
     getBook();
  }, [])


  return (
   <>
     <div className='min-h-screen container mx-auto md:px-20 px-4'>
       <div className='mt-28 items-center justify-center text-center'>
        <h1 className='text-2xl  md:text-4xl'>We're delighted to have you <span className='text-pink-500'>Here!:)</span></h1>
        <p className='mt-12'>
          Unlock the power of knowledge with our exclusive paid collection. 
          These carefully curated books are not just reads—they are investments in your growth,
           wealth, and mindset. Dive into the wisdom of world-renowned authors, discover strategies 
           that truly work, and elevate yourself beyond ordinary limits. When you invest in these
            books, you invest in a future of limitless possibilities.


        </p>
        <Link to={'/'} >
                <button className=' mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>Back</button>

        </Link>
       </div>

       <div className='mt-12 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8'>
          {   
          books.map((item)=>(
            <Cards key={item.id} item={item}/>
          ))
            
          }
        </div>
     

     </div>
   </>
  )
}

export default Course
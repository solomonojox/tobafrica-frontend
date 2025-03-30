import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const ErrorPage = () => {
  return (
    <>
      <Navbar/>
      <div className='errorPage h-[102vh] bg-[white] flex items-center justify-center gap-20 mx-20 p-10'>
        <div className='errorPage-details'>
          <h1 className='font-bold text-[60px]'>Page not found</h1>
          <p className='my-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi repellat rem eum quia ut totam itaque mollitia distinctio animi quibusdam.</p>
          <Link to='/' className='py-2 px-4 bg-primary rounded-xl text-white font-medium shadow'>Go back</Link>
        </div>
        <img src="./images/404.svg" alt="erro404" className='h-[100%]' />
      </div>
    </>
  )
}

export default ErrorPage
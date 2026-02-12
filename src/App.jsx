


import './App.css'
import { ProfilePicture } from './components/ProfilePicture'
import { ProfileName } from './components/ProfileName'
import { ListSocial } from './components/ListSocial'

function App() {


  return (
    <>
      <main className='container'>
        <h1 className='mt-5' >My Links</h1>
        <ProfilePicture/>

        <ProfileName username={"LaShayla Morrison"} />

        <ul class="list-group" >
          <ListSocial name={"GitHub"} link={"https://github.com/LaShaylaM35"} />
          <ListSocial name={"Calculator"} link={"https://github.com/LaShaylaM35/Calculator.git"} />
          <ListSocial name={"CapStoneProject"} link={"https://codexwebpage.netlify.app/"} />
        </ul>
      </main>
    </>
  )
}

export default App
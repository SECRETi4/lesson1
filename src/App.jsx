import { useTranslation } from 'react-i18next'
import './App.css'
import  './i18n'

function App() {


function darkmode(){
    document.body.classList.toggle("dark")
}
  return (
    <div>
      <header class="container">
<h2>Logo</h2>
<nav>
    <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Home</a></li>
        <li><a href="#">Home</a></li>
        <select name="" id="" className='select'>
          <option value="en">English</option>
          <option value="ru">Russia</option>
          <option value="uz">Uzbek</option>
        </select>
        <button onClick={darkmode} class="dark-btn">DarkMode</button>
    </ul>
</nav>
    </header>
    <main>
        <section>
            <div class="container">
                <div class="text">
                    <h3 class="wfe">Work that we produce  for our clients</h3>
                    <p class="ds">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
                    <button class="btn3">Get more details</button>
                </div>
             <img src="./a.png" alt="" />
            </div>
        </section>
    </main>
    </div>
  )
}

export default App

import './App.css';
import nkar from './nkar.jpg'
import nkar1 from './1.jpg'
import nkar2 from './2.jpg'
import nkar3 from './3.jpg'
import nkar4 from './4.jpg'
import nkar5 from './5.jpg'
import nkar6 from './6.jpg'
import nkar7 from './7.jpg'
import nkar8 from './8.jpg'
import nkar9 from './9.jpg'
import nkar10 from './10.jpg'
import nkar11 from './11.jpg'
import nkar12 from './12.jpg'
import nkar13 from './13.jpg'
import nkar14 from './14.jpg'
import nkar15 from './15.jpg'
import nkar16 from './16.jpg'
import nkar17 from './17.jpg'
import nkar18 from './18.jpg'
import nkar19 from './19.jpg'
import nkar20 from './20.jpg'
import nkar21 from './21.jpg'
import nkar22 from './22.jpg'
import nkar23 from './23.jpg'
import nkar24 from './24.jpg'
// import nkar25 from './25.jpg'
// import nkar26 from './26.jpg'
// import nkar27 from './27.jpg'
// import nkar28 from './28.jpg'
// import nkar29 from './29.jpg'
// import nkar30 from './30.jpg'
// import nkar31 from './31.jpg'

function App() {
  const arr = [
    nkar1,
    nkar2,
    nkar3,
    nkar4,
    nkar5,
    nkar6,
    nkar7,
    nkar8,
    nkar9,
    nkar10,
    nkar11,
    nkar12,
    nkar13,
    nkar14,
    nkar15,
    nkar16,
    nkar17,
    nkar18,
    nkar19,
    nkar20,
    nkar21,
    nkar22,
    nkar23,
    nkar24,
    // nkar25,
    // nkar26,
    // nkar27,
    // nkar28,
    // nkar29,
    // nkar30,
    // nkar31,
  ]


  return (
    <div className="App">
      {
        arr.map((elem,index)=>{
          return(
            <div className='Nkar' >
              <img src={elem} alt="" />
            </div>
          )
        })
      }
    </div>
  );
}

export default App;

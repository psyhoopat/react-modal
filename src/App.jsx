import './App.css'
import React from "react";

function App() {
    // способ подходит когда модальное окно без анимации
    const [open, setOpen] = React.useState(false)

  return (
      <div className="App">
          <button className="button" onClick={() => setOpen(true)}>Открыть окно</button>
          {open && (
              <div className="overlay">
                  <div className="modal">
                      <div className="modal-bar">
                          <div className="exit" onClick={() => setOpen(false)}></div>
                      </div>
                      <img className="img" src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExczNzZmo3N296aWRzbXhwZDc2ODNwNzFtdGY4OW90YTdsazJhdHkyeCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/26ufdipQqU2lhNA4g/giphy.gif" alt="image"/>
                  </div>
              </div>
          )}
      </div>
  )
}

export default App

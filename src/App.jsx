import './App.css'
import React from "react";

const Modal = ({ open, setOpen, children }) => {
    return (
        <div className={`overlay animated ${open ? 'show' : ''}`}>
            <div className="modal">
                <div className="modal-bar">
                    <div className="exit" onClick={() => setOpen(false)}></div>
                </div>
                {children}
            </div>
        </div>
    )
}

function App() {
    const [open, setOpen] = React.useState(false)

  return (
      <div className="App">
          <button className="button" onClick={() => setOpen(true)}>Открыть окно</button>
          {/*{open && <Modal open={open} setOpen={setOpen} />} без анимации */}
          <Modal open={open} setOpen={setOpen}>
              <img className="img" src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExczNzZmo3N296aWRzbXhwZDc2ODNwNzFtdGY4OW90YTdsazJhdHkyeCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/26ufdipQqU2lhNA4g/giphy.gif" alt="image"/>
          </Modal>
      </div>
  )
}

export default App

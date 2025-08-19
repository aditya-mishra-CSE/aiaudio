
import RangeDatePicker from "./components/RangeDatePicker"
import SingleDatePicker from "./components/SingleDatePicker"
import IDCardGenerator from "./components/IDCardGenerator"
import Speak from "./components/Speak"
import Speaker from "./components/Speaker"
import SpeakLang from "./components/SpeakLang"
import SLan from "./components/SLan"
import SpeLan from "./components/SpeLan"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  
  return (
    <>
      {/* <SingleDatePicker/>
      <RangeDatePicker/>
      <div className="app-container">
        <h2>React ID Card Generator</h2>
        <IDCardGenerator />
      </div> */}
      {/* <Speak/> */}
      {/* <Speaker/> */}
      {/* <SpeakLang/> */}
      {/* <SLan/> */}
      <SpeLan/>
      <ToastContainer/>
    </>
  )
}

export default App

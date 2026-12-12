import ReactDOM from "react-dom";
import { Link } from "react-router-dom"; 

function MobileMenu({isOpen,onClose}) {

    if(!isOpen) return null ;

  return ReactDOM.createPortal(
    <div className="mm-menu fixed inset-0 z-[9999] backdrop-blur-2xl flex items-center justify-center p-4 overflow-y-auto" >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-(--text) w-8 h-8 rounded-full flex items-center justify-center text-lg cursor-pointer transition-colors"
        >
          ✕
        </button>
      <ul className="mm-main-menu text-center text-2xl">
        <li className="py-4">
            <Link to="/#about" onClick={onClose}>About</Link>
        </li>
        <li className="py-4">
            <Link to="/#skills" onClick={onClose}>Skills</Link>
        </li>
        <li className="py-4">
            <Link to="/#services" onClick={onClose}>Services</Link>
        </li>
        <li className="py-4">
            <Link to="/#projects" onClick={onClose}>Projects</Link>
        </li>
        <li className="py-4">
            <Link to="/#contact" onClick={onClose}>Contact</Link>
        </li>
      </ul>
    </div>,
    document.body
  )
}

export default MobileMenu

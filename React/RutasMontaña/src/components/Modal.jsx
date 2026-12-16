import React from "react";
import "./styles/Modal.css";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-fondo">
      <div className="modal">
        <button className="boton-cerrar" onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;

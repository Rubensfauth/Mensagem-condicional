// src/components/MensagemStatus.jsx
import PropTypes from "prop-types";

function MensagemStatus({ mostraMensagem }) {
  return (
    <div>
      {mostraMensagem ? (
        <p>✅ A mensagem está visível!</p>
      ) : (
        <p>❌ A mensagem está oculta.</p>
      )}
    </div>
  );
}

MensagemStatus.propTypes = {
  mostraMensagem: PropTypes.bool.isRequired,
};

export default MensagemStatus;

import React from 'react';
const style = {
    padding: '20px',
    borderRadius: '5px',
    border: '1px solid #ccc',
}
const Button: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => {
    return (
        <button onClick={onClick}>{label}</button>
    );
}
export default Button;
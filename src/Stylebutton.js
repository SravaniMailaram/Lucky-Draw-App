import './Stylebutton.css';

function Stylebutton(props){
    const { text, onClick } = props;

    return <button className='StyleButton' onClick={onClick}>{text}</button>
}

export default Stylebutton;
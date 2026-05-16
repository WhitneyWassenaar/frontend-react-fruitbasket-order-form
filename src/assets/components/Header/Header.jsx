import './Header.css';
function Header({imgUrl}){
    return (
        <header>
            <img src={imgUrl} alt="fruitbasket banner van de website"/>
        </header>
    );
}

export default Header;
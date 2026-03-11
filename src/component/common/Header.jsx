
//props passed from Parent Component
//properties are READ-ONLY
function Header(props) {
    return (
        <header>
            <h1>Ecommerce APP - {props.title}</h1>
        </header>
    );
}

export default Header
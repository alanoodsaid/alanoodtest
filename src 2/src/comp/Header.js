
import { Navbar,NavItem,Nav,NavLink, Container } from "reactstrap"
import logo from '../images/logo-t.png'
export default function Header(){

    return (
        <>
        <Container fluid>

        <Navbar style={{background:"pink"}}>
            <img src={logo} alt="logo"/>

            <Nav className="d-flex justify-content-center" >
                <NavItem>
                    <NavLink href="/">DisplayCake</NavLink>
                </NavItem>
                       <NavItem>
                    <NavLink href="/add">AddCake</NavLink>
                </NavItem>
            </Nav>

        

        </Navbar>
                </Container>

        </>
    )
}

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./comp/Header";
import { Row, Container,Col } from "reactstrap";
import Footer from "./comp/Footer";
import DisplayCake from "./comp/DisplayCake";
import AddCake from "./comp/AddCake";
import { Provider } from "react-redux";
import myStore from "./store/myStore";
import cake from './images/cake.jpg'

function App() {
  return (
    <Provider store={myStore}>
      <Container fluid>
        <BrowserRouter>
          <Row>
            <Header />
          </Row>

          <Row>
            <Col>
                <Routes>
              <Route path="/" element={<DisplayCake />} />
              <Route path="/add" element={<AddCake />} />
            </Routes>
            </Col>
            <Col>
            <img src={cake} alt="cake"  style={{width:'200px',height:'200px'}}/>
            </Col>
      
          </Row>

          <Row>
            <Footer />
          </Row>
        </BrowserRouter>
      </Container>
    </Provider>
  );
}

export default App;

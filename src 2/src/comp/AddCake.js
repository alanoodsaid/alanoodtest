import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCake } from "../slice/mySlice";
import { Button, Card, Container } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
export default function AddCake() {
  const [cakecode, setCode] = useState("");
  const [cakename, setName] = useState("");
  const [cakeprice, setPrice] = useState("");
  const [caketopping, settopping] = useState("");
  const [size, setcakesize] = useState("");
  const [cakebox, setcakebox] = useState("");


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handelAddCake = () => {
    const newdatacake = {
      cakecode,
      cakename,
      cakeprice,
      caketopping,
      size,
      cakebox,
    };

    dispatch(addCake(newdatacake));

    navigate("/");
  };

  return (
    <Container fluid>
      <div className="d-flex justify-content-center align-items-center mt-4 ">
        <Card style={{ alignItems: "start", width: "500px", padding: "20px" }}>
          <h3>Add Cake</h3>
          <label>cake code:</label>
          <input
            className="form-control"
            placeholder="code"
            type="text"
            value={cakecode}
            onChange={(e) => setCode(e.target.value)}
          />
          <br />

          <label>cake name:</label>
          <input
            className="form-control"
            placeholder="name"
            type="text"
            value={cakename}
            onChange={(e) => setName(e.target.value)}
          />
          <br />

          <label>cake price:</label>
          <input
            className="form-control"
            placeholder="price"
            type="number"
            value={cakeprice}
            onChange={(e) => setPrice(e.target.value)}
          />
          <br />
          <label>Topping</label>
          <div className="form-control">
            <select
              value={caketopping}
              onChange={(e) => settopping(e.target.value)}
              className="d-flex justify-content-center align-items-center"
            >
              <option>select</option>
              <option>cherry</option>
              <option>sprinkls</option>
              <option>serup</option>
            </select>
          </div>
          <br />
          <label>size:</label>
          <label>small</label>

          <input
            type="radio"
            name="size"
            value="small"
            checked={size === "small"}
            onChange={(e) => setcakesize(e.target.value)}
          />
          <label>meduim</label>
          <input
            type="radio"
            name="size"
            value="meduim"
            checked={size === "meduim"}
            onChange={(e) => setcakesize(e.target.value)}
          />
          <label>large</label>
          <input
            type="radio"
            name="size"
            value="large"
            checked={size === "large"}
            onChange={(e) => setcakesize(e.target.value)}
          />
          <br />

          <div>

           
            <label>choose with box or not ?</label>
            <br/>
            Yes  <input type="checkbox" name='cakebox' value='yes' checked={cakebox==='yes'} onChange={(e)=>setcakebox(e.target.value)}/>
            &nbsp;&nbsp;

           No <input type="checkbox" name='cakebox' value='no' checked={cakebox==='no'} onChange={(e)=>setcakebox(e.target.value)}/>
          </div>
          <Button
            className=" btn btn-warning btn-sm form-control"
            onClick={handelAddCake}
          >
            Add Cake
          </Button>
        </Card>
      </div>
    </Container>
  );
}

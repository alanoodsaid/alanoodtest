import { useSelector } from "react-redux";

export default function DisplayCake() {
  const mySelect = useSelector((state) => state.myReducer.cakeData);

  return (
    <div className="container mt-3">
      <h3>Cake List</h3>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Code</th>
            <th>Name</th>
            <th>Price</th>
            <th>Topping</th>
            <th>Size</th>
            <th>box</th>
          </tr>
        </thead>
        <tbody>
          {mySelect.length > 0 ? (
            mySelect.map((cake, index) => (
              <tr key={cake.cakecode || index}>
                <td>{index + 1}</td>
                <td>{cake.cakecode}</td>
                <td>{cake.cakename}</td>
                <td>{cake.cakeprice}</td>
                <td>{cake.caketopping}</td>
                <td>{cake.size}</td>
                <td>{cake.cakebox}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No cakes available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

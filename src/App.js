import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserRegister from "./UserRegister";
import UserLogin from "./UserLogin";
import AdminHomePage from "./AdminHomePage";
import SellerHomePage from "./SellerHomePage";
import CustomerHomePage from "./CustomerHomePage";
import AddProduct from "./Product/AddProduct";
import SearchProducts from "./Product/searchProducts";
import Payment from "./Payment";
import AdminPaymentStatus from "./AdminPaymentStatus";
import FindAllData from "./FindAllData";

function App() {
  return (
    <div>
      <h1></h1>
      <BrowserRouter>
        <Routes>
          <Route
            path="/register"
            element={<UserRegister></UserRegister>}
          ></Route>
          <Route path="/" element={<UserLogin></UserLogin>}></Route>

          <Route
            path="/adminhome"
            element={<AdminHomePage></AdminHomePage>}
          ></Route>
          <Route
            path="/sellerhome"
            element={<SellerHomePage></SellerHomePage>}
          ></Route>
          <Route
            path="/custohome"
            element={<CustomerHomePage></CustomerHomePage>}
          ></Route>
          <Route
            path="/adminhome/createProduct"
            element={<AddProduct></AddProduct>}
          ></Route>
          <Route
            path="/adminhome/adminpayment"
            element={<AdminPaymentStatus></AdminPaymentStatus>}
          ></Route>
          <Route
            path="/searchProduct"
            element={<SearchProducts></SearchProducts>}
          ></Route>
          <Route path="/payment" element={<Payment></Payment>}></Route>
          <Route
            path="/adminhome/findbyallIds"
            element={<FindAllData></FindAllData>}
          ></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

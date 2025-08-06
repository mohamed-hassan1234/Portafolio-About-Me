import { Route, Routes } from "react-router-dom";
import Dashboard from "./Dashboard";
import Product from "./Product";
import Services from "./Services";
import Users from "./Users";
import Attendance from "./Attendance";
import Help from "./Help";
import Side from "./Side";
// import Side from "./Side";


function All() {
  return (
    <>
    <Side>
    <Routes>
     <Route path="/dash" element={<Dashboard/>} />
     <Route path="/product" element={ <Product/>} />
     <Route path="/services" element={ <Services/> } />
     <Route path="/users" element={ <Users/> } />
     <Route path="/attendance" element={  <Attendance/> } />
     <Route path="/help" element={   <Help/> } />
   
    
    </Routes>
    </Side>
    </>
  );
}
export default All;
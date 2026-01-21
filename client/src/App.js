import './App.css';
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";

import ClientsReader from './pages/ClientsReader';
import GoodsReader from './pages/GoodsReader';
import ControlReader from './pages/ControlReader';
import MaterialsReader from './pages/MaterialsReader';

import ClientsEditor from './pages/ClientsEditor';
import GoodsEditor from './pages/GoodsEditor';
import ControlEditor from './pages/ControlEditor';
import MaterialsEditor from './pages/MaterialsEditor';

import ClientsOmts from './pages/ClientsOmts';
import GoodsOmts from './pages/GoodsOmts';
import ControlOmts from './pages/ControlOmts';
import MaterialsOmts from './pages/MaterialsOmts';

import ClientsOmts2 from './pages/ClientsOmts2';
import GoodsOmts2 from './pages/GoodsOmts2';
import ControlOmts2 from './pages/ControlOmts2';
import MaterialsOmts2 from './pages/MaterialsOmts2';

import ClientsOmts3 from './pages/ClientsOmts3';
import GoodsOmts3 from './pages/GoodsOmts3';
import ControlOmts3 from './pages/ControlOmts3';
import MaterialsOmts3 from './pages/MaterialsOmts3';

import ClientsLab from './pages/ClientsLab';
import GoodsLab from './pages/GoodsLab';
import ControlLab from './pages/ControlLab';
import MaterialsLab from './pages/MaterialsLab';

import ClientsLab2 from './pages/ClientsLab2';
import GoodsLab2 from './pages/GoodsLab2';
import ControlLab2 from './pages/ControlLab2';
import MaterialsLab2 from './pages/MaterialsLab2';

import ClientsOtk from "./pages/ClientsOtk";
import GoodsOtk from "./pages/GoodsOtk";
import ControlOtk from './pages/ControlOtk';
import MaterialsEditorOtk from './pages/MaterialsEditorOtk';
//import Registration from './pages/Registration';
//import Login from './pages/Login';
import Profile from "./pages/Profile";

import ClientsTester from "./pages/ClientsTester";
import GoodsTester from './pages/GoodsTester';
import ControlTester from './pages/ControlTester';
import MaterialsTester from './pages/MaterialsTester';

import AllgoodsOtk from './pages/AllgoodsOtk';
import AllgoodsEditor from './pages/AllgoodsEditor';
import AllgoodsLab from './pages/AllgoodsLab';
import AllgoodsReader from './pages/AllgoodsReader';
import AllgoodsOmts from './pages/AllgoodsOmts';
import AllgoodsOmts2 from './pages/AllgoodsOmts2';
import AllgoodsOmts3 from './pages/AllgoodsOmts3';


import Registration from './pages/Registration';
import Login from './pages/Login';

import {AuthContext} from "./helpers/AuthContext"


function App() {


  return (
    <div className="App">

      <BrowserRouter>
        <div className="navbar">
          {/*<Link to="/createclient">Create Post</Link>*/}
        </div>
        <Routes>
          <Route path="/clients" element={<ClientsReader />} />
          <Route path="/client/:id" element={<GoodsReader />} />
          <Route path="/control/:id" element={<ControlReader />} />
          <Route path="/materials/:id" element={<MaterialsReader />} />

          <Route path="/shdclientsqdt" element={<ClientsEditor />} />
          <Route path="/shdclientqdt/:id" element={<GoodsEditor />} />
          <Route path="/shdcontrolqdt/:id" element={<ControlEditor />} />
          <Route path="/shdmaterialsqdt/:id" element={<MaterialsEditor />} />

          <Route path="/zvpclientshmd" element={<ClientsOmts />} />
          <Route path="/zvpclienthmd/:id" element={<GoodsOmts />} />
          <Route path="/zvpcontrolhmd/:id" element={<ControlOmts />} />
          <Route path="/zvpmaterialshmd/:id" element={<MaterialsOmts />} />

          <Route path="/zvpclientshmd2" element={<ClientsOmts2 />} />
          <Route path="/zvpclienthmd2/:id" element={<GoodsOmts2 />} />
          <Route path="/zvpcontrolhmd2/:id" element={<ControlOmts2 />} />
          <Route path="/zvpmaterialshmd2/:id" element={<MaterialsOmts2 />} />

          <Route path="/zvpclientshmd3" element={<ClientsOmts3 />} />
          <Route path="/zvpclienthmd3/:id" element={<GoodsOmts3 />} />
          <Route path="/zvpcontrolhmd3/:id" element={<ControlOmts3 />} />
          <Route path="/zvpmaterialshmd3/:id" element={<MaterialsOmts3 />} />

          <Route path="/clientslab" element={<ClientsLab />} />
          <Route path="/clientlab/:id" element={<GoodsLab />} />
          <Route path="/controllab/:id" element={<ControlLab />} />
          <Route path="/materialslab/:id" element={<MaterialsLab />} />

          <Route path="/clientslab2" element={<ClientsLab2 />} />
          <Route path="/clientlab2/:id" element={<GoodsLab2 />} />
          <Route path="/controllab2/:id" element={<ControlLab2 />} />
          <Route path="/materialslab2/:id" element={<MaterialsLab2 />} />

          <Route path="/clientsotk" element={<ClientsOtk />} />
          <Route path="/clientotk/:id" element={<GoodsOtk />} />
          <Route path="/controlotk/:id" element={<ControlOtk />} />
          <Route path="/materialseditorotk/:id" element={<MaterialsEditorOtk />} />

          <Route path="/clientstester" element={<ClientsTester />} />
          <Route path="/clienttester/:id" element={<GoodsTester />} />
          <Route path="/controltester/:id" element={<ControlTester />} />
          <Route path="/materialstester/:id" element={<MaterialsTester />} />

          <Route path="/allgoods" element={<AllgoodsOtk />} />
          <Route path="/allgoodseditor" element={<AllgoodsEditor />} />
          <Route path="/allgoodsomts" element={<AllgoodsOmts />} />
          <Route path="/allgoodsomts2" element={<AllgoodsOmts2 />} />
          <Route path="/allgoodsomts3" element={<AllgoodsOmts3 />} />
          <Route path="/allgoodslab" element={<AllgoodsLab />} />
          <Route path="/allgoodsreader" element={<AllgoodsReader />} />

          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/" element={<Login />} />

        </Routes>
      </BrowserRouter>
    </div>
  );

}

export default App;

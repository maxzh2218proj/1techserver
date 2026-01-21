import React, { useContext } from "react";
import {Formik, Form, Field, ErrorMessage} from "formik";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { AuthContext } from "../helpers/AuthContext";

function ClientsReader() {
  const [listOfClients, setListOfClients] = useState([]);
  const { authState } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [uname, usetName] = useState("");
  const [editId, setEditID] = useState(-1)

  let history = useNavigate();

  useEffect(() => {
    axios.get(`http://192.168.168.201:3001/clients`).then((response) => {
      setListOfClients(response.data)
    });
  }, []);

  const initialValues = {
    name: "",
  }

  return (
    <div>
      {/*<Link to="/clients" className="ListCl">Список заказчиков</Link>*/}
      <Link to="/allgoodsreader" className="ListCl2">База изделий</Link>
      <Link to="/" className="Out">Выйти из ЛК</Link>
      {listOfClients.map((value, key) => {
        return (
          <div key={key} className="client clientsreader">
            <div
              className="bodyClient"
              onClick={() => {
                history(`/client/${value.id}`);
              }}
            >
              {value.name}
            </div>
            {/*<button onClick={()=>deleteClient(value.id)}>delete</button>*/}
          </div>
        );
      })}
    </div>
  );
}

export default ClientsReader;
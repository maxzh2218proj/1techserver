import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../helpers/AuthContext";

function ControlEditor(){

    let {id} = useParams()
    const [clientObject, setClientObject] = useState({})
    const [goodObject, setGoodObject] = useState({})
    const [controls, setControls] = useState([])
    const [directionnum, setDirectionnum] = useState("")
    const [directionlink, setDirectionlink] = useState("")
    const [datedir, setDatedir] = useState("")
    const [opinionnum, setOpinionnum] = useState("")
    const [dateop, setDateop] = useState("")
    const [opinionlink, setOpinionlink] = useState("")
    
    const {authState} = useContext(AuthContext)

    const [udirectionnum, usetDirectionnum] = useState("")
    const [udirectionlink, usetDirectionLink] = useState("")
    const [udatedir, usetDatedir] = useState("")
    const [uopinionnum, usetOpinionnum] = useState("")
    const [udateop, usetDateop] = useState("")
    const [uopinionlink, usetOpinionlink] = useState("")
    const [editId, setEditID] = useState(-1)

    let history = useNavigate();

    useEffect(() => {

        axios.get(`http://192.168.168.201:3001/clients/byId/${id}`).then((response) => {
            setClientObject(response.data)
        });

        axios.get(`http://192.168.168.201:3001/goods/byGoodId/${id}`).then((response) => {
            setGoodObject(response.data)
        });

        axios.get(`http://192.168.168.201:3001/controlo/onegoodcontrol/${id}`).then((response) => {
            setControls(response.data)
        });

    }, []);

    const initialValues = {
        directionnum: "",
        directionlink: "",
        datedir: "",
        opinionnum: "",
        dateop: "",
        opinionlink: "",
    }

    return(
        <div className="clientPage">
            <Link to="/clients" className="ListCl">Список заказчиков</Link>
            <Link to="/" className="Out">Выйти из ЛК</Link>
            <div className="leftSide">
                <div className="client" id="individual">
                <div className="nameHeader">{goodObject.productname}</div>
                    {/*<div className="footer">
                        <button onClick={() => {deleteClient(clientObject.id)}}>Удалить ВСЮ ТАБЛИЦУ</button>
                    </div>*/}
                </div>
            </div>
            <div className="rightSide">
                <div className="listOfGoods">
                    <table border={1} width="100%">
                        <thead>
                        <tr>
                            <th>Вид контроля</th>
                            <th>№ направления</th>
                            <th>Ссылка на направление</th>
                            <th>Дата</th>
                            <th>№ заключения</th>
                            <th>Дата</th>
                            <th>Ссылка на заключение</th>
                        </tr>
                        </thead>
                        <tbody>
                            {controls.map((usr, i) => (
                                <tr key={i}>
                                    <td><b><i>{usr.controltype}</i></b></td>
                                    <td>{usr.directionnum}</td>
                                    <td><a href={"../Texserveroriginal/Направления/"+usr.directionlink} target="_blank">{usr.directionlink}</a></td>
                                    <td>{usr.datedir}</td>
                                    <td>{usr.opinionnum}</td>
                                    <td>{usr.dateop}</td>
                                    <td><a href={"../Texserveroriginal/Заключения/"+usr.opinionlink} target="_blank">{usr.opinionlink}</a></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )

}

export default ControlEditor;
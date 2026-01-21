import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../helpers/AuthContext";

function GoodsReader(){

    let {id} = useParams()
    const [clientObject, setClientObject] = useState({})
    const [goods, setGoods] = useState([])
    const [productname, setProductname] = useState("")
    const [heattreatment, setHeattreatment] = useState("")
    const [othersdocs, setOthersdocs] = useState("")
    const [technicalsolution, setTechnicalsolution] = useState("")
    const [vsrnm, setVsrnm] = useState("")
    const [reportingpassport, setReportingpassport] = useState("")
    const [heattreatment2, setHeattreatment2] = useState("")
    const [othersdocs2, setOthersdocs2] = useState("")
    const [technicalsolution2, setTechnicalsolution2] = useState("")
    const [vsrnm2, setVsrnm2] = useState("")
    const [reportingpassport2, setReportingpassport2] = useState("")
    const [control, setControl] = useState("")
    const {authState} = useContext(AuthContext)

    const [uproductname, usetProductname] = useState("")
    const [uheattreatment, usetHeattreatment] = useState("")
    const [uothersdocs, usetOthersdocs] = useState("")
    const [utechnicalsolution, usetTechnicalsolution] = useState("")
    const [uvsrnm, usetVsrnm] = useState("")
    const [ureportingpassport, usetReportingpassport] = useState("")
    const [uheattreatment2, usetHeattreatment2] = useState("")
    const [uothersdocs2, usetOthersdocs2] = useState("")
    const [utechnicalsolution2, usetTechnicalsolution2] = useState("")
    const [uvsrnm2, usetVsrnm2] = useState("")
    const [ureportingpassport2, usetReportingpassport2] = useState("")
    const [ucontrol, usetControl] = useState("")
    const [editId, setEditID] = useState(-1)

    let history = useNavigate();

    useEffect(() => {

        axios.get(`http://192.168.168.201:3001/clients/byId/${id}`).then((response) => {
            setClientObject(response.data)
        });

        axios.get(`http://192.168.168.201:3001/goods/oneclient/${id}`).then((response) => {
            setGoods(response.data)
        });

    }, []);

    const initialValues = {
        productname: "",
        heattreatment: "",
        othersdocs: "",
        technicalsolution: "",
        vsrnm: "",
        reportingpassport: "",
        heattreatment2: "",
        othersdocs2: "",
        technicalsolution2: "",
        vsrnm2: "",
        reportingpassport2: "",
        control: "",
    }

    return(
        <div className="clientPage">
            <Link to="/clients" className="ListCl">Список заказчиков</Link>
            <Link to="/" className="Out">Выйти из ЛК</Link>
            <div className="leftSide">
                <div className="client" id="individual">
                <div className="nameHeader">{clientObject.name}</div>
                    {/*<div className="footer">
                        <button onClick={() => {deleteClient(clientObject.id)}}>Удалить ВСЮ ТАБЛИЦУ</button>
                    </div>*/}
                </div>
            </div>
            <div className="rightSide">
                {/*<form action="" initialValues={initialValues} onSubmit={addGood}>
                    <input name="productname" placeholder="наименование изделия" autoComplete="off" value={productname} onChange={e => {setProductname(e.target.value)}} />
                    <input name="heattreatment" placeholder="термообработка" autoComplete="off" value={heattreatment} onChange={e => {setHeattreatment(e.target.value)}} />
                    <input name="othersdocs" placeholder="прочие документы" autoComplete="off" value={othersdocs} onChange={e => {setOthersdocs(e.target.value)}} /><br /><br />
                    <input name="technicalsolution" placeholder="тех.решение" autoComplete="off" value={technicalsolution} onChange={e => {setTechnicalsolution(e.target.value)}} />
                    <input name="vsrnm" placeholder="ВСРНМ" autoComplete="off" value={vsrnm} onChange={e => {setVsrnm(e.target.value)}} />
                    <input name="reportingpassport" placeholder="отчётный паспорт" autoComplete="off" value={reportingpassport} onChange={e => {setReportingpassport(e.target.value)}} />
                    <input name="control" placeholder="вид контроля" autoComplete="off" value={control} onChange={e => {setControl(e.target.value)}} />
                    <button type="submit" className="addGood">Добавить изделие</button>
                </form>*/}
                <div className="listOfGoods">
                    <table border={1} width="100%">
                        <thead>
                        <tr>
                            <th>Технический сервер АО "ВЗМЭО"</th>
                            <th>термообработка</th>
                            <th>прочие документы</th>
                            <th>тех.решение</th>
                            <th>ВСРНМ</th>
                            <th>отчётный паспорт</th>
                            <th>вид контроля</th>
                        </tr>
                        </thead>
                        <tbody>
                        {goods.map((usr, i) => {
                            return(
                                <tr key={i}>
                                    <td className="productlink" onClick={() => {history(`/materials/${usr.id}`);}}>{usr.productname}</td>
                                    <td><a href={"../Texserveroriginal/Термообработка/"+usr.heattreatment} target="_blank">{usr.heattreatment}</a></td>
                                    {/*<td><a href={"../Texserver/Термообработка/"+usr.heattreatment2} target="_blank">{usr.heattreatment2}</a></td>*/}
                                    <td><a href={"../Texserveroriginal/Прочиедокументы/"+usr.othersdocs} target="_blank">{usr.othersdocs}</a></td>
                                    {/*<td><a href={"../Texserver/Прочиедокументы/"+usr.othersdocs2} target="_blank">{usr.othersdocs2}</a></td>*/}
                                    <td><a href={"../Texserveroriginal/Технологическиерешения/"+usr.technicalsolution} target="_blank">{usr.technicalsolution}</a></td>
                                    {/*<td><a href={"../Texserver/Технологическиерешения/"+usr.technicalsolution2} target="_blank">{usr.technicalsolution2}</a></td>*/}
                                    <td><a href={"../Texserveroriginal/ВСНРМ/"+usr.vsrnm} target="_blank">{usr.vsrnm}</a></td>
                                    {/*<td><a href={"../Texserver/ВСНРМ/"+usr.vsrnm2} target="_blank">{usr.vsrnm2}</a></td>*/}
                                    <td><a href={"../Texserveroriginal/Отчётныйпасп/"+usr.reportingpassport} target="_blank">{usr.reportingpassport}</a></td>
                                    {/*<td><a href={"../Texserver/Отчётныйпасп/"+usr.reportingpassport2} target="_blank">{usr.reportingpassport2}</a></td>*/}
                                    <td onClick={() => {history(`/control/${usr.id}`);}} className="control">Перейти</td>
                                </tr>
                            )
                        })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )

}

export default GoodsReader;
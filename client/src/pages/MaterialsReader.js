import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, matchRoutes, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../helpers/AuthContext";

function MaterialsReader(){

    let {id} = useParams()
    const [clientObject, setClientObject] = useState({})
    const [goodObject, setGoodObject] = useState({})
    const [materials, setMaterials] = useState([])
    const [materialname, setMaterialname] = useState("")
    const [code, setCode] = useState("")
    const [mass, setMass] = useState("")
    const [normgood, setNormgood] = useState("")
    const [normorder, setNormorder] = useState("")
    const [note, setNote] = useState("")
    const [pki, setPki] = useState("")
    const [account, setAccount] = useState("")
    const [datepay, setDatepay] = useState("")
    const [supplier, setSupplier] = useState("")
    const [datearrival, setDatearrival] = useState("")
    const [datevk, setDatevk] = useState("")
    const [dateotk, setDateotk] = useState("")
    const [sertificate, setSertificate] = useState("")
    const [dateclosesert, setDateclosesert] = useState("")
    const [dop1, setDop1] = useState("")
    const [dop2, setDop2] = useState("")
    const [dop3, setDop3] = useState("")
    const [dop4, setDop4] = useState("")
    const [status, setStatus] = useState("")
    const {authState} = useContext(AuthContext)

    const [umaterialname, usetMaterialname] = useState("")
    const [ucode, usetCode] = useState("")
    const [umass, usetMass] = useState("")
    const [unormgood, usetNormgood] = useState("")
    const [unormorder, usetNormorder] = useState("")
    const [unote, usetNote] = useState("")
    const [upki, usetPki] = useState("")
    const [uaccount, usetAccount] = useState("")
    const [udatepay, usetDatepay] = useState("")
    const [usupplier, usetSupplier] = useState("")
    const [udatearrival, usetDatearrival] = useState("")
    const [udatevk, usetDatevk] = useState("")
    const [udateotk, usetDateotk] = useState("")
    const [usertificate, usetSertificate] = useState("")
    const [udateclosesert, usetDateclosesert] = useState("")
    const [udop1, usetDop1] = useState("")
    const [udop2, usetDop2] = useState("")
    const [udop3, usetDop3] = useState("")
    const [udop4, usetDop4] = useState("")
    const [ustatus, usetStatus] = useState("")
    const [editId, setEditID] = useState(-1)

    let history = useNavigate();

    useEffect(() => {

        axios.get(`http://192.168.168.201:3001/clients/byId/${id}`).then((response) => {
            setClientObject(response.data)
        });

        axios.get(`http://192.168.168.201:3001/goods/byGoodId/${id}`).then((response) => {
            setGoodObject(response.data)
        });

        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
            setMaterials(response.data)
        });

    }, []);

    const initialValues = {
        materialname: "",
        code: "",
        mass: "",
        normgood: "",
        normorder: "",
        note: "",
        pki: "",
        account: "",
        datepay: "",
        supplier: "",
        datearrival: "",
        datevk: "",
        dateotk: "",
        sertificate: "",
        dateclosesert: "",
        dop1: "",
        dop2: "",
        dop3: "",
        dop4: "",
        status: "",
    }

    return(
        <div className="materialPage">
            <Link to="/clients" className="ListCl">Список заказчиков</Link>
            <Link to="/" className="Out">Выйти из ЛК</Link>
            <div className="leftSide">
            <div className="material" id="individual">
                
                  <div>
                    <h2>{goodObject.datereceiptstate}</h2>
                    <div className="elcenter">
                      СК.З-510-12
                    </div>
                  </div>
                

                <div className="nameHeader2">{goodObject.productname}</div>
                {/********<div className="nameHeader3">{clientObject.name}</div>********/}

                  <div>
                    <h2>Срок обеспечения: {goodObject.periodprovision}</h2>
                    <h2>Срок изготовления: {goodObject.productiontime}</h2>
                    <h2>Зав.№ {goodObject.zav}</h2>
                    <h2>З-з {goodObject.ord}</h2>
                    <h2>Заметки {goodObject.zametki}</h2>
                    <div className="elcenter">
                      {/*<h2>{clientObject.name}</h2>*/}
                      <h2>{goodObject.quantity}<span> </span>шт</h2>
                    </div>
                  </div>

                {/********<button onClick={() => handleEditHeader(goodObject.id)} className="edit">редактировать шапку</button><button onClick={handleUpdateHeader} className="update">Обновить шапку</button>*/}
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
                            <th>Наименование,  сортамент и марка</th>
                            <th>Код   ед-цы велич.</th>
                            <th>Масса на изделие</th>
                            <th>Норма расхода на изделие</th>
                            <th>Норма расхода на заказ</th>
                            <th>Примечание</th>
                            <th>№ ПКИ</th>
                            <th>№ Счета</th>
                            <th>Дата   оплаты</th>
                            <th>Поставщик</th>
                            <th>Дата   прихода</th>
                            <th>Дата предъявл. на вход. контроль</th>
                            <th>Дата закрытия ВК</th>
                            <th>Сертификат (паспорт)</th>
                            {/*<th>Дата закрытия сертификата</th>*/}
                            <th>Доп поле 1</th>
                            <th>Доп поле 2</th>
                            <th>Доп поле 3</th>
                            <th>Доп поле 4</th>
                            <th>Статус</th>
                        </tr>
                        </thead>
                        <tbody>
                            {materials.map((usr, i) => (
                                <tr key={i} className={usr.status}>
                                <td className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                <td>{usr.code}</td>
                                <td className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                <td className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                <td className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                <td className={usr.style9} id={usr.style10}>{usr.note}</td>
                                <td><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                <td>{usr.account}</td>
                                <td>{usr.datepay}</td>
                                <td>{usr.supplier}</td>
                                <td>{usr.datearrival}</td>
                                <td>{usr.datevk}</td>
                                <td>{usr.dateotk}</td>
                                <td><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                {/*<td>{usr.dateclosesert}</td>*/}
                                <td>{usr.dop1}</td>
                                <td>{usr.dop2}</td>
                                <td>{usr.dop3}</td>
                                <td>{usr.dop4}</td>
                                <td>{usr.status}</td>
                            </tr>
                                
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )

}

export default MaterialsReader;
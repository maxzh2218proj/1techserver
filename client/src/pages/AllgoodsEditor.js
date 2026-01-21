import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../helpers/AuthContext";

function AllgoodsEditor(){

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
    const [datereceiptstate, setDatereceiptstate] = useState("")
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
    const [udatereceiptstate, usetDatereceiptstate] = useState("")
    const [editId, setEditID] = useState(-1)

    let history = useNavigate();

    useEffect(() => {

        axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
            setGoods(response.data)
        });

    }, []);

    const handleEdit = (id) => {
        axios.get('http://192.168.168.201:3001/goods/'+id)
        .then((response) => {
          console.log(response.data)
          usetProductname(response.data.productname)
          usetHeattreatment(response.data.heattreatment)
          usetOthersdocs(response.data.othersdocs)
          usetTechnicalsolution(response.data.technicalsolution)
          usetVsrnm(response.data.vsrnm)
          usetReportingpassport(response.data.reportingpassport)
          usetHeattreatment2(response.data.heattreatment2)
          usetOthersdocs2(response.data.othersdocs2)
          usetTechnicalsolution2(response.data.technicalsolution2)
          usetVsrnm2(response.data.vsrnm2)
          usetReportingpassport2(response.data.reportingpassport2)
          usetControl(response.data.control)
        })
        .catch(er => console.log(er))
        setEditID(id)
    }

    const handleUpdate1 = async () => {

        const formData = new FormData()

        
        formData.append('uheat', uheattreatment)

        try{
            await axios.patch(`http://192.168.168.201:3001/goods/he/${editId}`, formData, {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            })
          .then(res => {
            console.log(res)


      
            axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
      
            //location.reload()
            setEditID(-1)
          })
        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }


      const handleUpdate5 = async () => {

        const formData = new FormData()

        formData.append('uother', uothersdocs)

        try{
    
          await axios.patch(`http://192.168.168.201:3001/goods/updateotherdocs/${editId}`, formData, {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            })
          .then(res => {
            console.log(res)


      
            axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
      
            //location.reload()
            setEditID(-1)
          })

        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }
      

      const handleUpdate7 = async () => {

        const formData = new FormData()

        formData.append('utechsol', utechnicalsolution)

        try{
          await axios.patch(`http://192.168.168.201:3001/goods/updatetechsol/${editId}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
          .then(res => {
            console.log(res)


      
            axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
      
            //location.reload()
            setEditID(-1)
          })
        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }


      const handleUpdate8 = async () => {

        const formData = new FormData()

        formData.append('uvsr', uvsrnm)

        try{
    
        await axios.patch(`http://192.168.168.201:3001/goods/updatevsrnm/${editId}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
        .then(res => {
          console.log(res)


    
          axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
            setGoods(response.data)
          });
    
          //location.reload()
          setEditID(-1)
        })

        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }


      const handleUpdate9 = async () => {

        const formData = new FormData()

        formData.append('ureppas', ureportingpassport)

        try{
    
        await axios.patch(`http://192.168.168.201:3001/goods/updatereppas/${editId}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
        .then(res => {
          console.log(res)


    
          axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
            setGoods(response.data)
          });
    
          //location.reload()
          setEditID(-1)
        })

        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }


      const deleteHeattreatment = async (heatId) => {

        try{
          if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
              await axios.delete(`http://192.168.168.201:3001/goods/he/${heatId}`).then(response => {
                axios.patch(`http://192.168.168.201:3001/goods/delhe/${heatId}`).then(response => {
                  alert('Архив удалён');
                })
              })
              await axios.patch(`http://192.168.168.201:3001/goods/delhe/${editId}`, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              })
            .then(res => {
              console.log(res)
    
    
        
              axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
        
              //location.reload()
              setEditID(-1)
            }).catch(err => console.log(err))
          }
        }catch(error){
            console.log(error)
        }

      }

      const deleteOthersdocs = async (otherId) => {

        try{
          if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
              await axios.delete(`http://192.168.168.201:3001/goods/updateotherdocs/${otherId}`).then(response => {
                axios.patch(`http://192.168.168.201:3001/goods/delotherdocs/${otherId}`).then(response => {
                  alert('Архив удалён');
                })
              })
              await axios.patch(`http://192.168.168.201:3001/goods/delotherdocs/${editId}`, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              })
            .then(res => {
              console.log(res)
    
    
        
              axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
        
              //location.reload()
              setEditID(-1)
            }).catch(err => console.log(err))
          }
        }catch(error){
            console.log(error)
        }

      }

      const deleteTechnicalsolution = async (techId) => {

        try{
          if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
              await axios.delete(`http://192.168.168.201:3001/goods/updatetechsol/${techId}`).then(response => {
                axios.patch(`http://192.168.168.201:3001/goods/deltechsol/${techId}`).then(response => {
                  alert('Архив удалён');
                })
              })
              await axios.patch(`http://192.168.168.201:3001/goods/deltechsol/${editId}`, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              })
            .then(res => {
              console.log(res)
    
    
        
              axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
        
              //location.reload()
              setEditID(-1)
            }).catch(err => console.log(err))
          }
        }catch(error){
            console.log(error)
        }

      }

      const deleteVsrnm = async (vsnrmId) => {

        try{
          if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
              await axios.delete(`http://192.168.168.201:3001/goods/updatevsrnm/${vsnrmId}`).then(response => {
                axios.patch(`http://192.168.168.201:3001/goods/delvsrnm/${vsnrmId}`).then(response => {
                  alert('Архив удалён');
                })
              })
              await axios.patch(`http://192.168.168.201:3001/goods/delvsrnm/${editId}`, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              })
            .then(res => {
              console.log(res)
    
    
        
              axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
        
              //location.reload()
              setEditID(-1)
            }).catch(err => console.log(err))
          }
        }catch(error){
            console.log(error)
        }

      }

      const deleteReportingpassport = async (reportId) => {

        try{
          if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
              await axios.delete(`http://192.168.168.201:3001/goods/updatereppas/${reportId}`).then(response => {
                axios.patch(`http://192.168.168.201:3001/goods/delreppas/${reportId}`).then(response => {
                  alert('Архив удалён');
                })
              })
              await axios.patch(`http://192.168.168.201:3001/goods/delreppas/${editId}`, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              })
            .then(res => {
              console.log(res)
    
    
        
              axios.get(`http://192.168.168.201:3001/goods`).then((response) => {
                setGoods(response.data)
              });
        
              //location.reload()
              setEditID(-1)
            }).catch(err => console.log(err))
          }
        }catch(error){
            console.log(error)
        }

      }

    return(
      <div className="clientPage">
          <Link to="/shdclientsqdt" className="ListCl">Список заказчиков</Link>
          <Link to="/" className="Out">Выйти из ЛК</Link>
          
                <div className="tablesert">
                  <table border={1} width="100%">
                      <tr>
                          <th>Технический сервер АО "ВЗМЭО" (База изделий)</th>
                          <th>термообработка</th>
                          <th>прочие документы</th>
                          <th>тех.решение</th>
                          <th>ВСРНМ</th>
                          <th>отчётный паспорт</th>
                          <th>вид контроля</th>
                          <th>Редактирование</th>
                          <th>Удаление</th>
                      </tr>
                      <tbody>
                        {goods.map((usr, i) => {
                            return(
                                usr.id === editId ?
                                <tr>
                                    <td>
                                        {usr.productname}<br />
                                        {/*<input type="text" value={uproductname} onChange={e => usetProductname(e.target.value)}/>*/}
                                    </td>
                                    <td>
                                        {usr.heattreatment}<br />
                                        <input type="file" name="uheat" onChange={e => usetHeattreatment(e.target.files[0])}/>
                                        <button onClick={handleUpdate1}>Обновить</button>
                                        <button onClick={()=>deleteHeattreatment(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        {usr.heattreatment2}<br />
                                        <input type="file" name="uheat2" onChange={e => usetHeattreatment2(e.target.files[0])}/>
                                        <button onClick={handleUpdate12}>Обновить</button>
                                    </td>*/}
                                    <td>
                                        {usr.othersdocs}<br />
                                        <input type="file" name="uother" onChange={e => usetOthersdocs(e.target.files[0])}/>
                                        <button onClick={handleUpdate5}>Обновить</button>
                                        <button onClick={()=>deleteOthersdocs(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        {usr.othersdocs2}<br />
                                        <input type="file" name="uother2" onChange={e => usetOthersdocs2(e.target.files[0])}/>
                                        <button onClick={handleUpdate52}>Обновить</button>
                                    </td>*/}
                                    <td>
                                        {usr.technicalsolution}<br />
                                        <input type="file" name="utechsol" onChange={e => usetTechnicalsolution(e.target.files[0])}/>
                                        <button onClick={handleUpdate7}>Обновить</button>
                                        <button onClick={()=>deleteTechnicalsolution(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        {usr.technicalsolution2}<br />
                                        <input type="file" name="utechsol2" onChange={e => usetTechnicalsolution2(e.target.files[0])}/>
                                        <button onClick={handleUpdate72}>Обновить</button>
                                    </td>*/}
                                    <td>
                                        {usr.vsrnm}<br />
                                        <input type="file" name="uvsr" onChange={e => usetVsrnm(e.target.files[0])}/>
                                        <button onClick={handleUpdate8}>Обновить</button>
                                        <button onClick={()=>deleteVsrnm(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        {usr.vsrnm2}<br />
                                        <input type="file" name="uvsr2" onChange={e => usetVsrnm2(e.target.files[0])}/>
                                        <button onClick={handleUpdate82}>Обновить</button>
                                    </td>*/}
                                    <td>
                                        {usr.reportingpassport}<br />
                                        <input type="file" name="ureppas" onChange={e => usetReportingpassport(e.target.files[0])}/>
                                        <button onClick={handleUpdate9}>Обновить</button>
                                        <button onClick={()=>deleteReportingpassport(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        {usr.reportingpassport2}<br />
                                        <input type="file" name="ureppas2" onChange={e => usetReportingpassport2(e.target.files[0])}/>
                                        <button onClick={handleUpdate92}>Обновить</button>
                                    </td>*/}
                                    <td>
                                        {usr.control}<br />
                                        <input type="text" onChange={e => usetControl(e.target.value)}/>
                                    </td>
                                    <td>
                                        {/*<button onClick={handleUpdate} className="update">Обновить</button>*/}
                                    </td>
                                </tr>
                                :
                                <tr key={i}>
                                    <td className="productlink" onClick={() => {history(`/shdmaterialsqdt/${usr.id}`);}}>{usr.productname}</td>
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
                                    <td onClick={() => {history(`/shdcontrolqdt/${usr.id}`);}} className="control">Перейти</td>
                                    <td>
                                        <button onClick={() => handleEdit(usr.id)} className="edit">редактировать</button>
                                    </td>
                                    {/*<td>
                                        <button onClick={()=>deleteGood(usr.id)} className="delete">удалить</button>
                                    </td>*/}
                                </tr>
                              );
                            })}
                        </tbody>
                  </table>
                </div>
              
      </div>
    )

}

export default AllgoodsEditor;
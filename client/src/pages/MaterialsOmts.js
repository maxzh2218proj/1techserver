import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, matchRoutes, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../helpers/AuthContext";

function MaterialsOmts(){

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
    const [numsert, setNumsert] = useState("")
    const [status, setStatus] = useState("")
    const [style1, setStyle1] = useState("")
    const [style2, setStyle2] = useState("")
    const [style3, setStyle3] = useState("")
    const [style4, setStyle4] = useState("")
    const [style5, setStyle5] = useState("")
    const [style6, setStyle6] = useState("")
    const [style7, setStyle7] = useState("")
    const [style8, setStyle8] = useState("")
    const [style9, setStyle9] = useState("")
    const [style10, setStyle10] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false);
    const {authState} = useContext(AuthContext)
    const [table, setTable] = useState([])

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
    const [unumsert, usetNumsert] = useState("")
    const [ustatus, usetStatus] = useState("")
    const [ustyle1, usetStyle1] = useState("")
    const [ustyle2, usetStyle2] = useState("")
    const [ustyle3, usetStyle3] = useState("")
    const [ustyle4, usetStyle4] = useState("")
    const [ustyle5, usetStyle5] = useState("")
    const [ustyle6, usetStyle6] = useState("")
    const [ustyle7, usetStyle7] = useState("")
    const [ustyle8, usetStyle8] = useState("")
    const [ustyle9, usetStyle9] = useState("")
    const [ustyle10, usetStyle10] = useState("")

    const [udatereceiptstate, usetDatereceiptstate] = useState("")
    const [uperiodprovision, usetPeriodprovision] = useState("")
    const [uproductiontime, usetProductiontime] = useState("")
    const [uzav, usetZav] = useState("")
    const [uord, usetOrd] = useState("")
    const [uzametki, usetZametki] = useState("")
    const [uquantity, usetQuantity] = useState("")

    const [editId, setEditID] = useState(-1)
    const [editId2, setEditID2] = useState(-1)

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
        numsert: "",
        status: "",
        style1: "",
        style2: "",
        style3: "",
        style4: "",
        style5: "",
        style6: "",
        style7: "",
        style8: "",
        style9: "",
        style10: "",
    }

    const addMaterial = async (event) => {
        event.preventDefault();
        //const id = materials[materials.length-1].id+1;
        axios
            .post("http://192.168.168.201:3001/materials/onegood", {
                materialname: materialname,
                code: code,
                mass: mass,
                normgood: normgood,
                normorder: normorder,
                note: note,
                pki: pki,
                account: account,
                datepay: datepay,
                supplier: supplier,
                datearrival: datearrival,
                datevk: datevk,
                dateotk: dateotk,
                sertificate: sertificate,
                dateclosesert: dateclosesert,
                dop1: dop1,
                dop2: dop2,
                dop3: dop3,
                dop4: dop4,
                numsert: numsert,
                status: status,
                style1: style1,
                style2: style2,
                style3: style3,
                style4: style4,
                style5: style5,
                style6: style6,
                style7: style7,
                style8: style8,
                style9: style9,
                style10: style10,
                GoodId: id,
            },
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            }
            )
            .then((response) => {
                if(response.data.error){
                    console.log(response.data.error)
                }else{
                    const goodToAdd = {materialname: materialname, code: code, mass: mass, normgood: normgood, normorder: normorder, note: note, pki: pki, account: account, datepay: datepay, supplier: supplier, datearrival: datearrival, datevk: datevk, dateotk: dateotk, sertificate: sertificate, dateclosesert: dateclosesert, dop1: dop1, dop2: dop2, dop3: dop3, dop4: dop4, numsert: numsert, status: status, style1: style1, style2: style2, style3: style3, style4: style4, style5: style5, style6: style6, style7: style7, style8: style8, style9: style9, style10: style10};
                    setMaterials([...materials, goodToAdd]);
                    setMaterialname("");
                    setCode("");
                    setMass("");
                    setNormgood("");
                    setNormorder("");
                    setNote("");
                    setPki("");
                    setAccount("");
                    setDatepay("");
                    setSupplier("");
                    setDatearrival("");
                    setDatevk("");
                    setDateotk("");
                    setSertificate("");
                    setDateclosesert("");
                    setDop1("");
                    setDop2("");
                    setDop3("");
                    setDop4("");
                    setNumsert("");
                    setStatus("");
                    setStyle1("");
                    setStyle2("");
                    setStyle3("");
                    setStyle4("");
                    setStyle5("");
                    setStyle6("");
                    setStyle7("");
                    setStyle8("");
                    setStyle9("");
                    setStyle10("");
                }
                
            });

            await axios.get(`http://192.168.168.201:3001/clients/byId/${id}`).then((response) => {
                setClientObject(response.data)
            });
    
            await axios.get(`http://192.168.168.201:3001/goods/byGoodId/${id}`).then((response) => {
                setGoodObject(response.data)
            });

            await axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
                setMaterials(response.data)
            });

    };

    const handleFileUpload = (event) => {
        // get the selected file from the input
        const file = event.target.files[0];
        // create a new FormData object and append the file to it
        const formData = new FormData();
        formData.append("file", file);
        // make a POST request to the File Upload API with the FormData object and Rapid API headers
        axios
          .post(`http://192.168.168.201:3001/materials/${id}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
          .then((response) => {
            // handle the response
            console.log(response);
            axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
                setMaterials(response.data)
            });
          })
          .catch((error) => {
            // handle errors
            console.log(error);
          });
      };

      const deleteMaterial = (id) => {
        if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){

            axios.delete(`http://192.168.168.201:3001/materials/${id}`, {
                headers: {accessToken: localStorage.getItem('accessToken')},
            }).then(() => {
                setMaterials(materials.filter((val) => {
                    return val.id != id
                }))
            });

        }
      };


    const handleEdit = (id) => {
        axios.get('http://192.168.168.201:3001/materials/'+id)
        .then((response) => {
          console.log(response.data)
          usetMaterialname(response.data.materialname)
          usetCode(response.data.code)
          usetMass(response.data.mass)
          usetNormgood(response.data.normgood)
          usetNormorder(response.data.normorder)
          usetNote(response.data.note)
          usetPki(response.data.pki)
          usetAccount(response.data.account)
          usetDatepay(response.data.datepay)
          usetSupplier(response.data.supplier)
          usetDatearrival(response.data.datearrival)
          usetDatevk(response.data.datevk)
          usetDateotk(response.data.dateotk)
          usetSertificate(response.data.sertificate)
          usetDateclosesert(response.data.dateclosesert);
          usetDop1(response.data.dop1);
          usetDop2(response.data.dop2);
          usetDop3(response.data.dop3);
          usetDop4(response.data.dop4);
          usetNumsert(response.data.numsert);
          usetStatus(response.data.status);
          usetStyle1(response.data.style1);
          usetStyle2(response.data.style2);
          usetStyle3(response.data.style3);
          usetStyle4(response.data.style4);
          usetStyle5(response.data.style5);
          usetStyle6(response.data.style6);
          usetStyle7(response.data.style7);
          usetStyle8(response.data.style8);
          usetStyle9(response.data.style9);
          usetStyle10(response.data.style10);
        })
        .catch(er => console.log(er))
        setEditID(id)
      }

      const handleEditHeader = (id) => {
        axios.get('http://192.168.168.201:3001/goods/'+id)
        .then((response) => {
          console.log(response.data)
          usetDatereceiptstate(response.data.datereceiptstate)
          usetPeriodprovision(response.data.periodprovision)
          usetProductiontime(response.data.productiontime)
          usetZav(response.data.zav)
          usetOrd(response.data.ord)
          usetZametki(response.data.zametki)
          usetQuantity(response.data.quantity)
        })
        .catch(er => console.log(er))
        setEditID2(id)
      }
    
      const handleUpdate = () => {
    
        axios.patch("http://192.168.168.201:3001/materials/"+editId, {id: editId, materialname: umaterialname, code: ucode, mass: umass, normgood: unormgood, normorder: unormorder, note: unote, pki: upki, account: uaccount, datepay: udatepay, supplier: usupplier, datearrival: udatearrival, datevk: udatevk, dateotk: udateotk, sertificate: usertificate, dateclosesert: udateclosesert, dop1: udop1, dop2: udop2, dop3: udop3, dop4: udop4, numsert: unumsert, status: ustatus, style1: ustyle1, style2: ustyle2, style3: ustyle3, style4: ustyle4, style5: ustyle5, style6: ustyle6, style7: ustyle7, style8: ustyle8, style9: ustyle9, style10: ustyle10})
        .then(res => {
          console.log(res)
    
          axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
            setMaterials(response.data)
          });
    
          //location.reload()
          setEditID(-1)

          //history(`/updatemat`)

        }).catch(err => console.log(err))
    
      }

      const handleUpdateHeader = async () => {
    
        axios.patch("http://192.168.168.201:3001/goods/"+editId2, {id: editId2, datereceiptstate: udatereceiptstate, periodprovision: uperiodprovision, productiontime: uproductiontime, zav: uzav, ord: uord, zametki: uzametki, quantity: uquantity})
        .then(res => {
          console.log(res)
    
          //location.reload()
          setEditID2(-1)

          //history(`/updatemat`)

        }).catch(err => console.log(err))

        await axios.get(`http://192.168.168.201:3001/clients/byId/${id}`).then((response) => {
            setClientObject(response.data)
        });

        await axios.get(`http://192.168.168.201:3001/goods/byGoodId/${id}`).then((response) => {
            setGoodObject(response.data)
        });

        await axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
    
      }

      const handleUpdate1 = async () => {

        const formData = new FormData()

        
        formData.append('upk', upki)
    
        await axios.patch(`http://192.168.168.201:3001/materials/pkii/${editId}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
        .then(res => {
          console.log(res)


    
          axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
            setMaterials(response.data)
          });
    
          //location.reload()
          setEditID(-1)
        })
    
      }

      const handleUpdate2 = async () => {

        const formData = new FormData()

        
        formData.append('usert', usertificate)

        try{
    
        await axios.patch(`http://192.168.168.201:3001/materials/sert/${editId}`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
        .then(res => {
          console.log(res)


    
          axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
            setMaterials(response.data)
          });
    
          //location.reload()
          setEditID(-1)
        })

        }catch(error){
          alert("ВНИМАНИЕ, ОШИБКА! Возможно файл с таким именем уже существует. Переименуйте его и повторите попытку!")
          console.log(error)
        }
    
      }

      const deletePki = async (pkiId) => {

        try{
            if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
                await axios.delete(`http://192.168.168.201:3001/materials/pkii/${pkiId}`).then(response => {
                  axios.patch(`http://192.168.168.201:3001/materials/delpkii/${pkiId}`).then(response => {
                    alert('Архив удалён');
                  })
                })
                await axios.patch(`http://192.168.168.201:3001/materials/delpkii/${editId}`, {
                  headers: {
                    "Content-Type": "multipart/form-data",
                  },
                })
              .then(res => {
                console.log(res)
      
      
          
                axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
                  setMaterials(response.data)
                });
          
                //location.reload()
                setEditID(-1)
              }).catch(err => console.log(err))
            }
          }catch(error){
              console.log(error)
          }

      }

      const deleteSert = async (sertId) => {

        try{
            if(window.confirm("ВНИМАНИЕ!!! Вы подтверждаете удаление? ОТМЕНИТЬ НЕВОЗМОЖНО!!!")){
                await axios.delete(`http://192.168.168.201:3001/materials/sert/${sertId}`).then(response => {
                  axios.patch(`http://192.168.168.201:3001/materials/delsert/${sertId}`).then(response => {
                    alert('Архив удалён');
                  })
                })
                await axios.patch(`http://192.168.168.201:3001/materials/delsert/${editId}`, {
                  headers: {
                    "Content-Type": "multipart/form-data",
                  },
                })
              .then(res => {
                console.log(res)
      
      
          
                axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
                  setMaterials(response.data)
                });
          
                //location.reload()
                setEditID(-1)
              }).catch(err => console.log(err))
            }
          }catch(error){
              console.log(error)
          }

      }

      const monitorCheckbox = event => {

        const checkboxes = document.querySelectorAll('input[type=checkbox]');      
        const output = document.querySelector('.runningTotal');

        if (event.target.checked) {

          checkboxes.forEach(function(checkbox) {
                  checkbox.addEventListener('change', function() {
                      const runningTotal =
                          Array.from(checkboxes) 
                          .filter(i => i.checked) // remove unchecked checkboxes.
                          .map(i => i.dataset.amount ??= 0) //extract the amount, or 0
                          .reduce((total, item) => { return total + parseFloat(item)}, 0)
                          
                      console.log(runningTotal)
                      output.innerHTML = "<span style='font-weight: bold; font-size: 25px;'>Сумма норм расходов на изделие:   </span><span style='font-weight: bold; font-size: 30px; color: red;'>"+runningTotal+"</span>";
                      
                  })
            });

        }

        setIsSubscribed(current => !current);

      }

    return(
        <div className="materialPage">
            <Link to="/zvpclientshmd" className="ListCl">Список заказчиков</Link>
            <Link to="/" className="Out">Выйти из ЛК</Link>
            <div className="leftSide">
                <div className="material" id="individual">
                {
                  goodObject.id == editId2 ?
                  <div>
                    <b><span>Дата поступления ведомости: </span></b><input value={udatereceiptstate} onChange={e => usetDatereceiptstate(e.target.value)}/>
                    <div className="elcenter">
                      <b><span>Система менеджмента качества: </span></b>СК.З-510-12
                    </div>
                  </div>
                  :
                  <div>
                    <h2>{goodObject.datereceiptstate}</h2>
                    <div className="elcenter">
                      СК.З-510-12
                    </div>
                  </div>
                }

                <div className="nameHeader2">{goodObject.productname}</div>
                {/********<div className="nameHeader3">{clientObject.name}</div>********/}

                {
                  goodObject.id == editId2 ?
                  <div>
                    <h2>Срок обеспечения: <input value={uperiodprovision} onChange={e => usetPeriodprovision(e.target.value)}/></h2>
                    <h2>Срок изготовления: <input value={uproductiontime} onChange={e => usetProductiontime(e.target.value)}/></h2>
                    <h2>Зав.№ <input value={uzav} onChange={e => usetZav(e.target.value)}/></h2>
                    <h2>З-з <input value={uord} onChange={e => usetOrd(e.target.value)}/></h2>
                    <h2>Заметки <textarea type="text" cols="6" value={uzametki} onChange={e => usetZametki(e.target.value)}/></h2>
                    <div className="elcenter">
                      {/*<h2>{clientObject.name}</h2>*/}
                      <b><span>Количество: <input value={uquantity} onChange={e => usetQuantity(e.target.value)}/> шт</span></b>
                    </div>
                  </div>
                  :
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
                }

                <button onClick={() => handleEditHeader(goodObject.id)} className="edit">редактировать шапку</button><button onClick={handleUpdateHeader} className="update">Обновить шапку</button>
                    {/*<div className="footer">
                        <button onClick={() => {deleteClient(clientObject.id)}}>Удалить ВСЮ ТАБЛИЦУ</button>
                    </div>*/}
                </div>
            </div>
            <div className="rightSide">
                <form action="" initialValues={initialValues} onSubmit={addMaterial}>
                    <input name="materialname" placeholder="Наименование,  сортамент и марка" autoComplete="off" value={materialname} onChange={(event) => {setMaterialname(event.target.value)}} />
                    <input name="code" placeholder="Код   ед-цы велич." autoComplete="off" value={code} onChange={(event) => {setCode(event.target.value)}} />
                    <input name="mass" placeholder="Масса на изделие" autoComplete="off" value={mass} onChange={(event) => {setMass(event.target.value)}} />
                    <input name="normgood" placeholder="Норма расхода на изделие" autoComplete="off" value={normgood} onChange={(event) => {setNormgood(event.target.value)}} />
                    <input name="normorder" placeholder="Норма расхода на заказ" autoComplete="off" value={normorder} onChange={(event) => {setNormorder(event.target.value)}} />
                    <input name="note" placeholder="Примечание" autoComplete="off" value={note} onChange={(event) => {setNote(event.target.value)}} />
                    <input name="pki" placeholder="№ ПКИ" autoComplete="off" value={pki} onChange={(event) => {setPki(event.target.value)}} /><br /><br />
                    <input name="account" placeholder="№ Счёта" autoComplete="off" value={account} onChange={(event) => {setAccount(event.target.value)}} />
                    <input name="datepay" placeholder="Дата оплаты" autoComplete="off" value={datepay} onChange={(event) => {setDatepay(event.target.value)}} />
                    <input name="supplier" placeholder="Поставщик" autoComplete="off" value={supplier} onChange={(event) => {setSupplier(event.target.value)}} />
                    <input name="datearrival" placeholder="Дата прихода" autoComplete="off" value={datearrival} onChange={(event) => {setDatearrival(event.target.value)}} />
                    <input name="datevk" placeholder="Дата предъявления на вход.контроль" autoComplete="off" value={datevk} onChange={(event) => {setDatevk(event.target.value)}} />
                    <input name="numsert" placeholder="№серт" autoComplete="off" value={numsert} onChange={(event) => {setNumsert(event.target.value)}} />
                    <input name="dateotk" value="Недоступно" />
                    <input name="sertificate" placeholder="Сертификат (паспорт)" autoComplete="off" value={sertificate} onChange={(event) => {setSertificate(event.target.value)}} />
                    <input name="dateclosesert" placeholder="Дата закрытия сертификата" autoComplete="off" value={dateclosesert} onChange={(event) => {setDateclosesert(event.target.value)}} />
                    <input name="dop1" placeholder="Доп поле 1" autoComplete="off" value={dop1} onChange={(event) => {setDop1(event.target.value)}} />
                    <input name="dop2" placeholder="Доп поле 2" autoComplete="off" value={dop2} onChange={(event) => {setDop2(event.target.value)}} />
                    <input name="dop3" placeholder="Доп поле 3" autoComplete="off" value={dop3} onChange={(event) => {setDop3(event.target.value)}} />
                    <input name="dop4" placeholder="Доп поле 4" autoComplete="off" value={dop4} onChange={(event) => {setDop4(event.target.value)}} />
                    <select name="status" autoComplete="off" value={status} onChange={(event) => {setStatus(event.target.value)}}>
                        <option value="-">-</option>
                        <option value="вопрос_закрыт">вопрос закрыт (З)</option>
                        <option value="оплачено">оплачено (К)</option>
                        <option value="на_складе">на складе (Ж)</option>
                    </select>
                    <button type="submit" className="addMaterial">Добавить материал</button>
                </form>
                <br /><br /><br />
                <input type="file" onChange={handleFileUpload} />
                <div className="listOfGoods">
                    <div class="runningTotal" id="totalNormgood"></div>
                    <table border={1} width="100%">
                        <button onClick={() => handleEdit()} className="edit">редактировать</button>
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
                            <th>№серт</th>
                            <th>Дата закрытия ВК</th>
                            <th>Сертификат (паспорт)</th>
                            {/*<th>Дата закрытия сертификата</th>*/}
                            <th>Доп поле 1</th>
                            <th>Доп поле 2</th>
                            <th>Доп поле 3</th>
                            <th>Доп поле 4</th>
                            <th>Статус</th>
                            <th>Редактирование</th>
                            <th>Удаление</th>
                        </tr>
                        </thead>
                        <tbody>
                            {materials.map((usr, i) => (
                                usr.id === editId ?
                                <tr key={i}>
                                    <td className={usr.style1} id={usr.style2}>
                                        <textarea type="text" cols="14" value={umaterialname} onChange={e => usetMaterialname(e.target.value)}/><br />
                                        <form>
                                          <input type="radio" name="btn" value="B" onChange={e => usetStyle1(e.target.value)} />жирный<br />
                                          <input type="radio" name="btn" value="обыч" onChange={e => usetStyle1(e.target.value)} />не жирный
                                        </form>
                                        <form>
                                          <input type="radio" name="btn" value="s" onChange={e => usetStyle2(e.target.value)} />синий<br />
                                          <input type="radio" name="btn" value="w" onChange={e => usetStyle2(e.target.value)} />чёрн
                                        </form>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={ucode} onChange={e => usetCode(e.target.value)}/>
                                    </td>
                                    <td className={usr.style3} id={usr.style4}>
                                        <textarea type="text" cols="4" value={umass} onChange={e => usetMass(e.target.value)}/><br />
                                        <form>
                                          <input type="radio" name="btn" value="B" onChange={e => usetStyle3(e.target.value)} />жирн<br />
                                          <input type="radio" name="btn" value="обыч" onChange={e => usetStyle3(e.target.value)} />нежир
                                        </form>
                                        <form>
                                          <input type="radio" name="btn" value="s" onChange={e => usetStyle4(e.target.value)} />син<br />
                                          <input type="radio" name="btn" value="w" onChange={e => usetStyle4(e.target.value)} />чёрн
                                        </form>
                                    </td>
                                    <td className={usr.style5} id={usr.style6}>
                                        <textarea type="text" cols="4" value={unormgood} onChange={e => usetNormgood(e.target.value)}/>
                                        <form>
                                          <input type="radio" name="btn" value="B" onChange={e => usetStyle5(e.target.value)} />жирн<br />
                                          <input type="radio" name="btn" value="обыч" onChange={e => usetStyle5(e.target.value)} />нежир
                                        </form>
                                        <form>
                                          <input type="radio" name="btn" value="s" onChange={e => usetStyle6(e.target.value)} />син<br />
                                          <input type="radio" name="btn" value="w" onChange={e => usetStyle6(e.target.value)} />чёрн
                                        </form>
                                    </td>
                                    <td className={usr.style7} id={usr.style8}>
                                        <textarea type="text" cols="4" value={unormorder} onChange={e => usetNormorder(e.target.value)}/>
                                        <form>
                                          <input type="radio" name="btn" value="B" onChange={e => usetStyle7(e.target.value)} />жирн<br />
                                          <input type="radio" name="btn" value="обыч" onChange={e => usetStyle7(e.target.value)} />нежир
                                        </form>
                                        <form>
                                          <input type="radio" name="btn" value="s" onChange={e => usetStyle8(e.target.value)} />син<br />
                                          <input type="radio" name="btn" value="w" onChange={e => usetStyle8(e.target.value)} />чёрн
                                        </form>
                                    </td>
                                    <td className={usr.style9} id={usr.style10}>
                                        <textarea type="text" cols="7" value={unote} onChange={e => usetNote(e.target.value)}/>
                                        <form>
                                          <input type="radio" name="btn" value="B" onChange={e => usetStyle9(e.target.value)} />жирн<br />
                                          <input type="radio" name="btn" value="обыч" onChange={e => usetStyle9(e.target.value)} />нежир
                                        </form>
                                        <form>
                                          <input type="radio" name="btn" value="s" onChange={e => usetStyle10(e.target.value)} />син<br />
                                          <input type="radio" name="btn" value="w" onChange={e => usetStyle10(e.target.value)} />чёрн
                                        </form>
                                    </td>
                                    <td>
                                        <input type="file" style={{width: "50px"}} name="upk" onChange={e => usetPki(e.target.files[0])}/>
                                        <button onClick={handleUpdate1}>Обновить</button>
                                        <button onClick={()=>deletePki(usr.id)}>Удалить</button>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={uaccount} onChange={e => usetAccount(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="6" value={udatepay} onChange={e => usetDatepay(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="6" value={usupplier} onChange={e => usetSupplier(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="6" value={udatearrival} onChange={e => usetDatearrival(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="14" value={udatevk} onChange={e => usetDatevk(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={unumsert} onChange={e => usetNumsert(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="6" value="Недоступно"/>
                                    </td>
                                    <td>
                                        <input type="file" style={{width: "50px"}} name="usert" onChange={e => usetSertificate(e.target.files[0])}/>
                                        <button onClick={handleUpdate2}>Обновить</button>
                                        <button onClick={()=>deleteSert(usr.id)}>Удалить</button>
                                    </td>
                                    {/*<td>
                                        <textarea type="text" cols="7" value={udateclosesert} onChange={e => usetDateclosesert(e.target.value)}/>
                                    </td>*/}
                                    <td>
                                        <textarea type="text" cols="4" value={udop1} onChange={e => usetDop1(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={udop2} onChange={e => usetDop2(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={udop3} onChange={e => usetDop3(e.target.value)}/>
                                    </td>
                                    <td>
                                        <textarea type="text" cols="4" value={udop4} onChange={e => usetDop4(e.target.value)}/>
                                    </td>
                                    <td>
                                        <select name="status" autoComplete="off" value={ustatus} onChange={e => usetStatus(e.target.value)}>
                                            <option value="-">-</option>
                                            <option value="вопрос_закрыт">вопрос закрыт (З)</option>
                                            <option value="оплачено">оплачено (К)</option>
                                            <option value="на_складе">на складе (Ж)</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button onClick={handleUpdate} className="update">Обновить</button>
                                    </td>
                                </tr>
                                :
                                <tr key={i} className={usr.status}>
                                    <td className={usr.style1} id={usr.style2} onClick={(e)=>{console.log(e.target)}}>{usr.materialname}</td>
                                    <td>{usr.code}</td>
                                    <td className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td className={usr.style5} id={usr.style6}>
                                        {usr.normgood}
                                        <input type="checkbox" data-amount={usr.normgood} value={isSubscribed} onChange={monitorCheckbox} id="subscribe" name="subscribe" />
                                    </td>
                                    <td className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td>{usr.account}</td>
                                    <td>{usr.datepay}</td>
                                    <td>{usr.supplier}</td>
                                    <td>{usr.datearrival}</td>
                                    <td>{usr.datevk}</td>
                                    <td>{usr.numsert}</td>
                                    <td>{usr.dateotk}</td>
                                    <td><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    {/*<td>{usr.dateclosesert}</td>*/}
                                    <td>{usr.dop1}</td>
                                    <td>{usr.dop2}</td>
                                    <td>{usr.dop3}</td>
                                    <td>{usr.dop4}</td>
                                    <td>{usr.status}</td>
                                    <td>
                                        <button onClick={() => handleEdit(usr.id)} className="edit">редактировать</button>
                                    </td>
                                    <td>
                                        <button onClick={()=>deleteMaterial(usr.id)} className="delete">удалить</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )

}

export default MaterialsOmts;
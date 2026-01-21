import React, {useContext, useEffect, useState} from "react";
import { useParams, useNavigate, matchRoutes, Link } from "react-router-dom";
import axios from "axios";
import {TickCircle, Slash} from "upn-icons";
import { CIcon } from '@coreui/icons-react';
import { cilBan, cilCalendarCheck } from '@coreui/icons';
import { AuthContext } from "../helpers/AuthContext";

function MaterialsOmts3(){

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
    const [editId, setEditID] = useState(-1)
    const [editId1, setEditID1] = useState(-1)
    const [editId2, setEditID2] = useState(-1)
    const [editId3, setEditID3] = useState(-1)
    const [editId4, setEditID4] = useState(-1)
    const [editId5, setEditID5] = useState(-1)
    const [editId6, setEditID6] = useState(-1)
    const [editId7, setEditID7] = useState(-1)
    const [editId8, setEditID8] = useState(-1)
    const [editId9, setEditID9] = useState(-1)
    const [editId10, setEditID10] = useState(-1)
    const [editId11, setEditID11] = useState(-1)
    const [editId12, setEditID12] = useState(-1)
    const [editId13, setEditID13] = useState(-1)
    const [editId14, setEditID14] = useState(-1)
    const [editId15, setEditID15] = useState(-1)
    const [editId16, setEditID16] = useState(-1)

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


    const handleEdit1a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetMaterialname(response.data.materialname)
      })
      .catch(er => console.log(er))
      setEditID1(id)
    }

    const handleEdit2a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetCode(response.data.code)
      })
      .catch(er => console.log(er))
      setEditID2(id)
    }

    const handleEdit3a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetMass(response.data.mass)
      })
      .catch(er => console.log(er))
      setEditID3(id)
    }

    const handleEdit4a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetNormgood(response.data.normgood)
      })
      .catch(er => console.log(er))
      setEditID4(id)
    }

    const handleEdit5a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetNormorder(response.data.normorder)
      })
      .catch(er => console.log(er))
      setEditID5(id)
    }

    const handleEdit6a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetNote(response.data.note)
      })
      .catch(er => console.log(er))
      setEditID6(id)
    }

    const handleEdit7a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetPki(response.data.pki)
      })
      .catch(er => console.log(er))
      setEditID7(id)
    }

    const handleEdit8a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetAccount(response.data.account)
      })
      .catch(er => console.log(er))
      setEditID8(id)
    }

    const handleEdit9a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetDatepay(response.data.datepay)
      })
      .catch(er => console.log(er))
      setEditID9(id)
    }

    const handleEdit10a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetSupplier(response.data.supplier)
      })
      .catch(er => console.log(er))
      setEditID10(id)
    }

    const handleEdit11a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetDatearrival(response.data.datearrival)
      })
      .catch(er => console.log(er))
      setEditID11(id)
    }

    const handleEdit12a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetDatevk(response.data.datevk)
      })
      .catch(er => console.log(er))
      setEditID12(id)
    }

    const handleEdit13a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetNumsert(response.data.numsert)
      })
      .catch(er => console.log(er))
      setEditID13(id)
    }

    const handleEdit14a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetDateotk(response.data.dateotk)
      })
      .catch(er => console.log(er))
      setEditID14(id)
    }

    const handleEdit15a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetSertificate(response.data.sertificate)
      })
      .catch(er => console.log(er))
      setEditID15(id)
    }

    const handleEdit16a = (id) => {
      axios.get('http://192.168.168.201:3001/materials/'+id)
      .then((response) => {
        console.log(response.data)
        usetNumsert(response.data.numsert)
      })
      .catch(er => console.log(er))
      setEditID16(id)
    }

    const handleUpdate1a = () => {
    
      axios.patch("http://192.168.168.201:3001/materials/"+editId1, {id: editId1, materialname: umaterialname})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID1(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate1ab = () => {
    
      axios.patch("http://192.168.168.201:3001/materials/"+editId1, {id: editId1})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID1(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate2a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId2, {id: editId2, code: ucode})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID2(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate2ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId2, {id: editId2})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID2(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate3a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId3, {id: editId3, mass: umass})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID3(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate3ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId3, {id: editId3})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID3(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate4a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId4, {id: editId4, normgood: unormgood})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID4(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate4ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId4, {id: editId4})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID4(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate5a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId5, {id: editId5, normorder: unormorder})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID5(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate5ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId5, {id: editId5})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID5(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate6a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId6, {id: editId6, note: unote})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID6(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate6ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId6, {id: editId6})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID6(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate7a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId7, {id: editId7, pki: upki})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID7(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate7ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId7, {id: editId7})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID7(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate8a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId8, {id: editId8, account: uaccount})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID8(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate8ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId8, {id: editId8})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID8(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate9a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId9, {id: editId9, datepay: udatepay})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID9(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate9ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId9, {id: editId9})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID9(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate10a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId10, {id: editId10, supplier: usupplier})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID10(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate10ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId10, {id: editId10})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID10(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate11a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId11, {id: editId11, datearrival: udatearrival})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID11(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate11ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId11, {id: editId11})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID11(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate12a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId12, {id: editId12, datevk: udatevk})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID12(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate12ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId12, {id: editId12})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID12(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate13a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId13, {id: editId13, numsert: unumsert})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID13(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate13ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId13, {id: editId13})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID13(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate14a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId14, {id: editId14, dateotk: udateotk})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID14(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate14ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId14, {id: editId14})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID14(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate15a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId15, {id: editId15, sertificate: usertificate})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID15(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate15ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId15, {id: editId15})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID15(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate16a = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId16, {id: editId16, numsert: unumsert})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID16(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
    }

    const handleUpdate16ab = () => {
  
      axios.patch("http://192.168.168.201:3001/materials/"+editId16, {id: editId16})
      .then(res => {
        console.log(res)
  
        axios.get(`http://192.168.168.201:3001/materials/onegood/${id}`).then((response) => {
          setMaterials(response.data)
        });
  
        //location.reload()
        setEditID16(-1)

        //history(`/updatemat`)

      }).catch(err => console.log(err))
  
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

    return(
        <div className="materialPage">
            <Link to="/zvpclientshmd3" className="ListCl">Список заказчиков</Link>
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
                {/*<form action="" initialValues={initialValues} onSubmit={addMaterial}>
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
                    </select>
                    <button type="submit" className="addMaterial">Добавить материал</button>
                </form>
                <br /><br /><br />
                <input type="file" onChange={handleFileUpload} />*/}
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
                            <th>№серт</th>
                            <th>Дата закрытия ВК</th>
                            <th>Сертификат (паспорт)</th>
                            <th>Статус</th>
                        </tr>
                        </thead>
                        <tbody>
                            {materials.map((usr, i) => (
                                usr.id === editId1 ?
                                <tr key={i} className={usr.status}>
                                    <td className={usr.style1} id={usr.style2}>
                                      <textarea type="text" cols="14" value={umaterialname} onChange={e => usetMaterialname(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate1a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate1ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td className={usr.style3} id={usr.style4} style={{backgroundColor: "#dbdbdb"}}>{usr.mass}</td>
                                    <td className={usr.style5} id={usr.style6} style={{backgroundColor: "#dbdbdb"}}>{usr.normgood}</td>
                                    <td className={usr.style7} id={usr.style8} style={{backgroundColor: "#dbdbdb"}}>{usr.normorder}</td>
                                    <td className={usr.style9} id={usr.style10} style={{backgroundColor: "#dbdbdb"}}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId2 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td>
                                      <textarea type="text" cols="4" value={ucode} onChange={e => usetCode(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate2a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate2ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId3 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td className={usr.style3} id={usr.style4}>
                                      <textarea type="text" cols="4" value={umass} onChange={e => usetMass(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate3a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate3ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId4 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td className={usr.style5} id={usr.style6}>
                                      <textarea type="text" cols="4" value={unormgood} onChange={e => usetNormgood(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate4a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate4ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId5 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td className={usr.style7} id={usr.style8}>
                                      <textarea type="text" cols="4" value={unormorder} onChange={e => usetNormorder(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate5a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate5ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId6 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td className={usr.style9} id={usr.style10}>
                                      <textarea type="text" cols="7" value={unote} onChange={e => usetNote(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate6a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate6ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId7 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td>
                                        <input type="file" style={{width: "50px"}} name="upk" onChange={e => usetPki(e.target.files[0])}/>
                                        <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate1}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate7ab} />
                                        <button onClick={()=>deletePki(usr.id)}>Удалить</button>
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId8 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td>
                                      <textarea type="text" cols="4" value={uaccount} onChange={e => usetAccount(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate8a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate8ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId9 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td>
                                      <textarea type="text" cols="6" value={udatepay} onChange={e => usetDatepay(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate9a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate9ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId10 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td>
                                      <textarea type="text" cols="6" value={usupplier} onChange={e => usetSupplier(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate10a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate10ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId11 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td>
                                      <textarea type="text" cols="6" value={udatearrival} onChange={e => usetDatearrival(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate11a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate11ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId12 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td>
                                      <textarea type="text" cols="14" value={udatevk} onChange={e => usetDatevk(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate12a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate12ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId13 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td>
                                      <textarea type="text" cols="4" value={unumsert} onChange={e => usetNumsert(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate13a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate13ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId14 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td>
                                      <textarea type="text" cols="6" value={udateotk} onChange={e => usetDateotk(e.target.value)}/><br />
                                      <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate14a}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate14ab} />
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                usr.id === editId15 ?
                                <tr key={i} className={usr.status}>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style1} id={usr.style2}>{usr.materialname}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.code}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a></td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.account}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datepay}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.supplier}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datearrival}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.datevk}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.numsert}</td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.dateotk}</td>
                                    <td>
                                        <input type="file" style={{width: "50px"}} name="usert" onChange={e => usetSertificate(e.target.files[0])}/>
                                        <CIcon icon={cilCalendarCheck} className="iconaccept" onClick={handleUpdate2}/><CIcon icon={cilBan} className="iconcancel" onClick={handleUpdate15ab} />
                                        <button onClick={()=>deletePki(usr.id)}>Удалить</button>
                                    </td>
                                    <td style={{backgroundColor: "#dbdbdb"}}>{usr.status}</td>
                                </tr>
                                :
                                <tr key={i} className={usr.status}>
                                    <td className={usr.style1} id={usr.style2} onClick={()=>handleEdit1a(usr.id)}>{usr.materialname}</td>
                                    <td onClick={()=>handleEdit2a(usr.id)}>{usr.code}</td>
                                    <td onClick={()=>handleEdit3a(usr.id)} className={usr.style3} id={usr.style4}>{usr.mass}</td>
                                    <td onClick={()=>handleEdit4a(usr.id)} className={usr.style5} id={usr.style6}>{usr.normgood}</td>
                                    <td onClick={()=>handleEdit5a(usr.id)} className={usr.style7} id={usr.style8}>{usr.normorder}</td>
                                    <td onClick={()=>handleEdit6a(usr.id)} className={usr.style9} id={usr.style10}>{usr.note}</td>
                                    <td><a href={"../Texserveroriginal/ПКИ/"+usr.pki} target="_blank">{usr.pki}</a><br />
                                        <button onClick={()=>handleEdit7a(usr.id)}>Редак</button>
                                    </td>
                                    <td onClick={()=>handleEdit8a(usr.id)}>{usr.account}</td>
                                    <td onClick={()=>handleEdit9a(usr.id)}>{usr.datepay}</td>
                                    <td onClick={()=>handleEdit10a(usr.id)}>{usr.supplier}</td>
                                    <td onClick={()=>handleEdit11a(usr.id)}>{usr.datearrival}</td>
                                    <td onClick={()=>handleEdit12a(usr.id)}>{usr.datevk}</td>
                                    <td onClick={()=>handleEdit13a(usr.id)}>{usr.numsert}</td>
                                    <td onClick={()=>handleEdit14a(usr.id)}>{usr.dateotk}</td>
                                    <td><a href={"../Texserveroriginal/Сертификаты/"+usr.sertificate} target="_blank">{usr.sertificate}</a><br />
                                        <button onClick={()=>handleEdit15a(usr.id)}>Редак</button>
                                    </td>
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

export default MaterialsOmts3;
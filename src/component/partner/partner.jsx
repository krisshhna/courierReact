import { Link } from 'react-router-dom';
import "./../setting.css";
import PartnerService from '../../service/partnerService';
import { useEffect, useState } from 'react';

function Partner(){
    let [getRec, setRec] = useState({result:[]});
    useEffect(()=>{
        allList();
    },[]);

    let allList =  async()=>{
        await PartnerService.getAllPartner().then((res)=>{
            setRec(res.data);
        }).catch((err)=>{
            console.log(err);
        });
    }

    useEffect(()=>{
    },[getRec]);

    return (
        <>  
            <div className="row">
                    <button>
                        <Link to="/partner-add">Add</Link>
                    </button>
            </div>

            <div className="row">
                <table>
                    {getRec.result.length>0 && (
                        <thead>
                            <tr>
                                <td>Sr No</td>
                                <td>Name</td>
                                <td>Partner Code</td>
                                <td>Prefix</td>
                                <td>status</td>
                            </tr>
                        </thead>
                    )}

                    <tbody>
                        {getRec.result.map((item, ind)=>(
                            <tr key={item._id}>
                                <td>{ind+1}</td>
                                <td>{item.partnerName}</td>
                                <td>{item.partnerCode}</td>
                                <td>{item.prefix}</td>
                                <td>{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
export default Partner;
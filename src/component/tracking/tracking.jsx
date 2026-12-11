import { useEffect, useState } from "react";
import PartnerService from "../../service/partnerService";

const Tracking = ()=>{
    let [getRec, setRec] = useState({result:[]});
    let [getRec2, setRec2] = useState({result:[]});
    useEffect(()=>{
        allList();
    },[])

    async function allList(){
        await PartnerService.allOrder().then((res)=>{
            setRec({result:res.data.result});
        }).catch((err)=>{
            console.log(err);
        });
    }

    useEffect(()=>{
    },[getRec]);

    async function changeRecord(id){
        await PartnerService.trackOrder(id).then((res)=>{
            setRec2({result:res.data.result});
        }).catch((err)=>{
            console.log(err);
        })
    }

    return (
        <>
            <div className="row">
                <h2>All Tracking</h2>
            </div>

            <div className="row">
                <div className="rowVal">
                    <select onChange={(e)=>changeRecord(e.target.value)}>
                        <option>Select an option</option>
                        {getRec.result.map((item, ind)=>(
                            <option key={item._id} value={item.orderId}>{item.orderId}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="row">
                <div className="rowVal">
                    {getRec2.result.map((item, ind)=>(
                        <div className="provideMeName" key={item._id}>
                            <div className="trackingPoint">
                                <span className="trackingDot"></span>
                            </div>

                            <div className="trackingContent">
                                <div className="trackingHeader">
                                    <h4>{item.shipmentStatus}</h4>
                                </div>

                                <p className="trackingDate">
                                    {new Date(item.createdAt).toLocaleString('en-IN')}
                                </p>

                                <p className="trackingMessage">
                                    {item.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Tracking;
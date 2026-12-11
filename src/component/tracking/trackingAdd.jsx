import { useEffect, useState } from "react";
import PartnerService from "../../service/partnerService";

const TrackingAdd = ()=>{
    let [getRec, setRec] = useState({result:[]});
    useEffect(()=>{
        allList();
    },[])

    async function allList(){
        await PartnerService.allTrack().then((res)=>{
            setRec(res.data);
        }).catch((err)=>{
            console.log(err);
        });
    }

    useEffect(()=>{
        console.log(getRec);
    },[getRec]);

    return (
        <>
            <div className="row">

            </div>
        </>
    )
}
export default TrackingAdd;
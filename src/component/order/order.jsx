import { Link, useNavigate } from 'react-router-dom';
import "./../setting.css";
import { useEffect, useState } from 'react';
import PartnerService from '../../service/partnerService';


function Order(){
     let navigate = useNavigate();
    let [getRec, setRec] = useState({result:[]});
    useEffect(()=>{
        allList();
    },[]);

    async function allList(){
        await PartnerService.allOrder().then((res)=>{
            setRec(res.data);
        })
    }

    useEffect(()=>{
    },[getRec]);

    const changeStatus = async (id)=>{
         await PartnerService.trackOrder(id).then((res)=>{
            setRec(prev => ({
            ...prev,
                result: prev.result.map(item =>
                    item.orderId === id ? { ...item, tracking: [...item.tracking,res.data.result[0]]}: item
                )
            }));
        })
    }

    const uploadBulk = async ()=>{
        let abc = {
                orderId:'',
                courier:{partner:'URBANBOLT', courierOrderId:'', awbNumber:''},
                shipmentStatus:'',
                requestPayload:{
                    orderId:"",
                    pickupAddress:{name:'ABC Store', city:'pune', pincode:411032, phone:8256987415},
                    dropAddress:{customerName:'Customer', address:'kalyan west', city:'Mumbai', pincode:400043, phone:8521479632},
                    package:{weight:2, quantity:1}
                }
            }
        let result = [];
        for(let a=1;a<100;a++){
            let newAbc = {...abc,
                orderId:'',
                courier:{...abc.courier, partner:a%2?'URBANBOLT':'Delhi'},
                shipmentStatus:'',
                requestPayload:{
                    ...abc.requestPayload,
                    orderId:"",
                    pickupAddress:{...abc.requestPayload.pickupAddress, name:`Ab store ${a}`},
                    dropAddress:{...abc.requestPayload.dropAddress, name:`Customer ${a}`},
                    package:{...abc.requestPayload.package, weight:2*a}
                }
            }

            result.push(newAbc)
        }
     
        await PartnerService.bulkUpload({allRecord:result}).then((res)=>{
            allList();
            // alert(JSON.stringify(res.data.result, null, 2));
        }).catch((err)=>{
            console.log(err);
        })
    }

    const cancelItem = async (id)=>{
        await PartnerService.cancelOrder(id).then((res)=>{
            setRec(prev => ({
            ...prev,
                result: prev.result.map(item =>
                    item.orderId === id ? { ...item, tracking: [...item.tracking,{shipmentStatus:'CANCELLED'}]}: item
                )
            }));
        })
    }

    return (
        <>  
            <div className="row">
                    <button>
                        <Link to="/order-add">Add</Link>
                    </button>

                    <button onClick={uploadBulk}> Add Bulk Record </button>
                     <button > Total Record({getRec?.result?.length}) </button>
            </div>

            <div className="row">
                <table>
                    {getRec.result.length>0 && (
                        <thead>
                            <tr>
                                <td>Sr No</td>
                                <td>Partner Code</td>
                                <td>Pickup city</td>
                                <td>Pickup name</td>
                                <td>Pickup number</td>
                                <td>Drop City</td>
                                <td>Drop name</td>
                                <td>Drop number</td>
                                <td>status</td>
                                <td>Edit</td>
                                <td>Cancel</td>
                            </tr>
                        </thead>
                    )}

                    <tbody>
                        {getRec.result.map((item, ind)=>(
                            <tr key={item._id}>
                                <td>{ind+1}</td>
                                <td>{item.courier.partner}</td>
                                <td>{item.requestPayload.pickupAddress.city}</td>
                                <td>{item.requestPayload.pickupAddress.name}</td>
                                <td>{item.requestPayload.pickupAddress.phone}</td>
                                <td>{item.requestPayload.dropAddress.city}</td>
                                <td>{item.requestPayload.dropAddress.customerName}</td>
                                <td>{item.requestPayload.dropAddress.phone}</td>
                                <td className={
                                    item.tracking[item.tracking.length - 1]?.shipmentStatus?.toUpperCase() === 'CANCELLED'
                                        ? 'statusRed'
                                        : item.tracking[item.tracking.length - 1]?.shipmentStatus?.toUpperCase() === 'DELIVERED'
                                            ? 'statusGreen' : 'statusNormal'
                                }>
                                    {item.tracking[item.tracking.length-1].shipmentStatus}
                                </td>
                                <td>
                                    {!['CANCELLED', 'FAILED','DELIVERED','NA'].includes(
                                            item.tracking[item.tracking.length - 1]?.shipmentStatus
                                        ) && (
                                            <button
                                                type="button"
                                                onClick={() => changeStatus(item.orderId)}
                                            >
                                                StatusChange
                                            </button>
                                        )}
                                </td>
                                <td>
                                    {/* {item.tracking[item.tracking.length-1].shipmentStatus !== 'CANCELLED' &&  item.tracking[item.tracking.length-1].shipmentStatus !== 'DELIVERED' && item.tracking[item.tracking.length-1].shipmentStatus !== 'FAILED'  && (
                                        <button type="button" onClick={()=>cancelItem(item.orderId)}>StatusChange</button>
                                    )} */}
                                    {!['CANCELLED','DELIVERED','FAILED','REJECTED','NA'].includes(
                                            item.tracking[item.tracking.length - 1]?.shipmentStatus
                                        ) && (
                                            <button
                                                type="button"
                                                onClick={() => cancelItem(item.orderId)}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
export default Order;
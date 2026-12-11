import { useNavigate } from "react-router-dom";
import { cfi, orderAdd } from "../../common/common";
import PartnerService from "../../service/partnerService";
import { useEffect, useState } from "react";

const OrderAdd = ()=>{
    let navigate = useNavigate();
    let [getRec, setRec] = useState({result:[]});
    useEffect(()=>{
        allList();
    },[]);

    async function allList(){
        await PartnerService.getAllPartner().then((res)=>{
            setRec(res.data);
        }) 
    }

    useEffect(()=>{
    },[getRec]);

    let {register, handleSubmit, getValues, setValue, formState:{isValid, errors}} = cfi.forms.useForm({
        resolver:cfi.forms.zodResolver(orderAdd),
        mode:'onSubmit',
        defaultValues:{
            orderId:'',
            courier:{partner:'', courierOrderId:'', awbNumber:''},
            shipmentStatus:'',
            requestPayload:{
                orderId:'',
                pickupAddress:{name:'ABC Store', city:'pune', pincode:'411032', phone:'8256987415'},
                dropAddress:{customerName:'Customer', address:'kalyan west', city:'Mumbai', pincode:'400043', phone:'8521479632'},
                package:{weight:'2', quantity:'1'}
            }
        }
    });

    const onSubmit = async (data)=>{
        await PartnerService.createOrder(data).then((res)=>{
            console.log(res);
            navigate('/order');
        }).catch((err)=>{
            console.log("Status:", err.response?.status);
            console.log("Backend error:", err.response?.data);
            console.log("Full error:", err);
        })
    }
    const errorRec = (err)=>{
        console.log(err);
    }

    return (
        <>
            <div className="row">
                <h2>Add Order </h2>
            </div>

            <div className="row">
                <form onSubmit={(e)=>{console.log('clicked'); handleSubmit(onSubmit, errorRec)(e)}}>
                    <div className="row">
                        <h5>Courier</h5>
                        <div className="rowVal">
                            <label>Courier Partner</label>
                            <select {...register(`courier.partner`)}>
                                <option>Select option</option>
                                {getRec.result.map((item,ind)=>(
                                    <option key={item.partnerCode} value={item.partnerCode}>{item.partnerName}</option>
                                ))}
                            </select>
                            <span>{errors?.courier?.partner?.message}</span>
                        </div>
                    </div>

                    <div className="row">
                        <h5>Pick up address</h5>
                        <div className="rowVal">
                            <label>Name</label>
                            <input type="text" {...register(`requestPayload.pickupAddress.name`)} placeholder="Name"/>
                        </div>

                        <div className="rowVal">
                            <label>City</label>
                            <input type="text" {...register(`requestPayload.pickupAddress.city`)} placeholder="City"/>
                        </div>

                        <div className="rowVal">
                            <label>Pincode</label>
                            <input type="text" {...register(`requestPayload.pickupAddress.pincode`)} placeholder="Pincode"/>
                        </div>

                        <div className="rowVal">
                            <label>Phone</label>
                            <input type="text" {...register(`requestPayload.pickupAddress.phone`)} placeholder="Phone"/>
                        </div>
                    </div>

                    <div className="row">
                        <h5>Drop address</h5>
                        <div className="rowVal">
                            <label>Name</label>
                            <input type="text" {...register(`requestPayload.dropAddress.customerName`)} placeholder="Name"/>
                        </div>

                        <div className="rowVal">
                            <label>Address</label>
                            <input type="text" {...register(`requestPayload.dropAddress.address`)} placeholder="address"/>
                        </div>

                        <div className="rowVal">
                            <label>City</label>
                            <input type="text" {...register(`requestPayload.dropAddress.city`)} placeholder="City"/>
                        </div>

                        <div className="rowVal">
                            <label>Pincode</label>
                            <input type="text" {...register(`requestPayload.dropAddress.pincode`)} placeholder="Pincode"/>
                        </div>

                        <div className="rowVal">
                            <label>Phone</label>
                            <input type="text" {...register(`requestPayload.dropAddress.phone`)} placeholder="Phone"/>
                        </div>
                    </div>

                    <div className="row">
                        <h5>Package</h5>
                        <div className="rowVal">
                            <label>Weight</label>
                            <input type="text" {...register(`requestPayload.package.weight`)} placeholder="Weight"/>
                        </div>

                        <div className="rowVal">
                            <label>Quantity</label>
                            <input type="text" {...register(`requestPayload.package.quantity`)} placeholder="Quantity"/>
                        </div>
                    </div>
                    {getRec.result.length > 0 && (
                        <button type="submit" >Submit Order</button>
                    )}
                </form>
            </div>
        </>
    )
}
export default OrderAdd;
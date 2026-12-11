import { useNavigate } from "react-router-dom";
import { cfi, partnerSchema } from "../../common/common";
import PartnerService from "../../service/partnerService";
import { useEffect } from "react";

function PartnerAdd(){
    let navigate = useNavigate();

    let {register, getValues, setValue, control, handleSubmit, formState:{isValid, errors}} = cfi.forms.useForm({
        mode:'onSubmit',
        resolver:cfi.forms.zodResolver(partnerSchema),
        defaultValues:{
            partnerName:'', partnerCode:'',baseUrl:'http:dummy.baseurl/', prefix:'', 
            apiEndPoint:{genOrder:'dummy/create', genMethod:'GET', canOrder:'dummy/cancel', canMethod:'PATCH', trackOrder:'dummy/:id/track', trackMethod:'GET'}, 
            status:'ACTIVE',
            authDetail:{userName:'', password:'', secretKey:''}, originalReq:{}, originalRes:{}
        }
    })

    const submitRecord = async(data)=>{
        await PartnerService.createPartner(data).then((res)=>{
            alert('Record added successfully!');
            navigate('/partner');
        }).catch((err)=>{
            console.log(err);
        })
    }  
    const error = (err)=>{
        console.log(`error message `,err);
    } 

    return (
        <>
            <div className="row">
                <h2>Add Partner</h2>
                <br/>
            </div>
                <div className="row">
                    <div className="">
                        <form onSubmit={(e)=>{console.log('clicked');handleSubmit(submitRecord, error)(e)}}>
                            <div className="row">
                                <div className="rowVal">
                                    <label>Name</label>
                                    <input placeholder="name" type="text" {...register(`partnerName`, {onChange:(e)=>{
                                        setValue('partnerCode',e.target.value.toUpperCase().replace(/\s+/g,''))
                                    }})}/>
                                    <span className="error">{errors?.partnerName?.message}</span>
                                </div>

                                <div className="rowVal">
                                    <label>Partner Code</label>
                                    <input placeholder="base url" disabled={true} type="text" {...register(`partnerCode`)}/>
                                    <span className="error">{errors?.partnerCode?.message}</span>
                                </div>

                                <div className="rowVal">
                                    <label>Base Url</label>
                                    <input placeholder="base url"  type="text" {...register(`baseUrl`)}/>
                                    <span className="error">{errors?.baseUrl?.message}</span>
                                </div>
                                 <div className="rowVal">
                                    <label>Prefix</label>
                                    <input placeholder="Prefix"  type="text" {...register(`prefix`)}/>
                                    <span className="error">{errors?.prefix?.message}</span>
                                </div>

                                <div className="rowVal">
                                    <label>Status</label>
                                    <select {...register(`status`)}>
                                        <option value="ACTIVE">ACTIVE</option>
                                        <option value="INACTIVE">In Active</option>
                                    </select>
                                </div>

                            </div>

                            <div className="row">
                                <div className="rowVal">
                                    <label>Generate Order Path</label>
                                     <input placeholder="create order path"  type="text" {...register(`apiEndPoint.genOrder`)}/>
                                    <span className="error">{errors?.apiEndPoint?.genOrder?.message}</span>
                               </div>

                               <div className="rowVal">
                                    <label>GenOrder Method</label>
                                    <select {...register(`apiEndPoint.genMethod`)}>
                                        <option value="GET">Get</option>
                                        <option value="GET">POST</option>
                                        <option value="PATCH">PATCH</option>
                                    </select>
                               </div>

                               <div className="rowVal">
                                    <label>Cancel order Path</label>
                                     <input placeholder="cancel order path"  type="text" {...register(`apiEndPoint.canOrder`)}/>
                                    <span className="error">{errors?.apiEndPoint?.canOrder?.message}</span>
                               </div>

                               <div className="rowVal">
                                <label>CanOrder Method</label>
                                    <select {...register(`apiEndPoint.canMethod`)}>
                                        <option value="GET">Get</option>
                                        <option value="GET">POST</option>
                                        <option value="PATCH">PATCH</option>
                                    </select>
                               </div>

                               <div className="rowVal">
                                    <label>Track order path</label>
                                    <input placeholder="Track order path"  type="text" {...register(`apiEndPoint.trackOrder`)}/>
                                    <span className="error">{errors?.apiEndPoint?.trackOrder?.message}</span>
                               </div>

                               <div className="rowVal">
                                    <label>Track Order Method</label>
                                    <select {...register(`apiEndPoint.trackMethod`)}>
                                        <option value="GET">Get</option>
                                        <option value="GET">POST</option>
                                        <option value="PATCH">PATCH</option>
                                    </select>
                               </div>
                            </div>

                            <div className="row">
                                <div className="rowVal">
                                        <label>UserName</label>
                                        <input placeholder="userName"  type="text" {...register(`authDetail.userName`)}/>
                                        <span className="error">{errors?.authDetail?.userName?.message}</span>
                                </div>

                                <div className="rowVal">
                                        <label>Password</label>
                                        <input placeholder="password"  type="password" {...register(`authDetail.password`)}/>
                                        <span className="error">{errors?.authDetail?.password?.message}</span>
                                </div>

                                <div className="rowVal">
                                        <label>Secret Key</label>
                                        <input placeholder="password"  type="text" {...register(`authDetail.secretKey`)}/>
                                        <span className="error">{errors?.authDetail?.secretKey?.message}</span>
                                </div>
                            </div>

                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>
        </>
    )
}
export default PartnerAdd;
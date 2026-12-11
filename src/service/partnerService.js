import api from '../common/axios';

const PartnerService = {
    getAllPartner:()=>{
        return api.get('partner')
    },
    createPartner:(data)=>{
        return api.post(`partner`, data)
    },
    allOrder:()=>{
        return api.get('orders/all');
    },
    createOrder:(data)=>{
        return api.post('orders',data);
    },
    trackOrder:(id)=>{
        return api.get(`orders/${id}/track`);
    },
    cancelOrder:(id)=>{
        return api.post(`orders/${id}/cancel`);
    },
    bulkUpload:(data)=>{
        return api.post(`orders/bulk`, data);
    }
}
export default PartnerService;
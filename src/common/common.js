import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import z from 'zod';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from "react-router-dom";

export const cfi = {
    forms : {zodResolver, useFieldArray, useForm, z, useParams},
    nav:    {Link, useNavigate}
}

export const partnerSchema = z.object({
    partnerName:z.string().min(1,'Name is required'),
    partnerCode:z.string(),
    prefix:z.string().min(1, 'Prefix is required'),
    integration:z.string().default('Api'),
    baseUrl:z.string().min(1, 'Link is required'),
    apiEndPoint:z.object({
        genOrder:z.string().min(1, 'path is required'),
        genMethod:z.string(),
        canOrder:z.string().min(1, 'Cancel path is required'),
        canMethod:z.string(),
        trackOrder:z.string().min(1, 'track path is required'),
        trackMethod:z.string(),
    }),
    authDetail:z.object({
        userName:   z.string().min(1,'userName is required'),
        password:   z.string().min(1, 'Password is required'),
        secretKey:  z.string().min(1, 'secret key is required')
    }),
    status:z.string().default('ACTIVE'),
});

export const orderAdd = z.object({
    orderId:z.string().optional(),
    courier:z.object({
        partner:z.string().min(1, 'partner is required'),
        courierOrderId:z.string().optional(),
        awbNumber:z.string().optional()
    }),
    shipmentStatus:z.string().optional(),
    requestPayload:z.object({
        orderId:z.string().optional(),
        pickupAddress:z.object({
            name:z.string().optional(),
            city:z.string().optional(),
            pincode:z.coerce.number().optional(),
            phone:z.coerce.number().optional()
        }),
        dropAddress:z.object({
            customerName:z.string().optional(),
            address:z.string().optional(),
            city:z.string().optional(),
            pincode:z.coerce.number().optional(),
            phone:z.coerce.number().optional()
        }),
        package:z.object({
            weight:z.coerce.number().optional(),
            quantity:z.coerce.number().optional()
        })
    })
})
import {yupResolver} from '@hookform/resolvers/yup'
import { useForm } from "react-hook-form";
import * as yup from 'yup';




export const Form = ()=>{
    
    const schema = yup.object().shape({
        FullName:yup.string().required("enter cname"),
        email:yup.string().required("enter valid mail"),
        age:yup.number().positive().integer().required("enter number correctlu").min(18),
        password:yup.string().required("enter correct pass").min(4).max(10),
        confirmPassword:yup
        .string()
        .oneOf([yup.ref("password"),null] ," password dont match")
        .required("enter same pass"),
    });
    const {register,handleSubmit , formState:{errors}} = useForm({
        resolver:yupResolver(schema),
    });
    const onSubmit=(data)=>{
        console.log(data);
        
    }


    return(
        <div className='forms-container'>

        <form className="forms" onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder="name" {...register("FullName")}/>
          <p>{errors.FullNmae?.message}</p>
          <input type="text" placeholder="email" {...register("email")}/>
          <p>{errors.email?.message}</p>
          <input type="text" placeholder="age"  {...register("age")}/>
          <p>{errors.age?.message}</p>
          <input type="password" placeholder="passwword"  {...register("password")}/>
          <p>{errors.password?.message}</p>
          <input type="password" placeholder="confirm Password"  {...register("confirmPassword")}/>
          <p>{errors.confirmPassword?.message}</p>
          <input className="submitmo" type="submit"/>
        </form>
        </div>
      );
      
    
}
  
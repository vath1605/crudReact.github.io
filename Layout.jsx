import React, { useEffect, useRef, useState } from 'react'
import Button from '../btn/Button'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import List from './List';
const Layout = () => {
const [list,setList] = useState([]);
useEffect(()=>{
    nameRef.current.focus();
},[list]);
const [isShow,setIsShow] = useState(false);
const toggle =()=>{
    setIsShow(!isShow);
}
const click=(id)=>{
    if(confirm("Are u sure to delete? ")){
        let newArr = list.filter(val=>(
            val.id != id
        ))
        setList(newArr);
    }
} 
let nameRef = useRef(null);
let emailRef = useRef(null);
let passRef = useRef(null);
const logIn =()=>{  
    // console.log(nameRef.current.value);
    // console.log(emailRef.current.value);
    // console.log(passRef.current.value);
    if(nameRef.current.value != '' && emailRef.current.value != '' && passRef.current.value != ''){
        let obj = {
            id: list.length + 1,
            name : nameRef.current.value,
            email : emailRef.current.value,
            pass : passRef.current.value
        }
        setList(val=>[...val,obj]);

        nameRef.current.value = '';
        emailRef.current.value = '';
        passRef.current.value = '';
    }
}

  return (
    <main className='wfull h-screen flex'>
        <section className='w-1/2 h-full flex justify-center items-center'>
            <form className='w-2/3 bg-gray-100 p-20 rounded-2xl'>
                <div className="text-center">
                    <h1 className='text-red-800 font-bold text-3xl mb-5'>Log In</h1>
                    <p className='text-gray-500 mb-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                </div>
                <div className="mb-8 flex flex-col">
                    <label className='mb-2' htmlFor="name">Input Username <span className='text-red-500'>*</span></label>
                    <input ref={nameRef} placeholder='Username...' className='form-control' type="text" id="name" />
                </div>
                <div className="mb-8 flex flex-col">
                    <label className='mb-2' htmlFor="email">Input Email <span className='text-red-500'>*</span></label>
                    <input ref={emailRef} placeholder='Email Address...' className='form-control' type="email" id="email" />
                </div>
                <div className="mb-8 flex flex-col">
                    <label className='mb-2' htmlFor="pass">Input Password <span className='text-red-500'>*</span></label>
                    <div className='relative'>
                        {
                            isShow ? (<input ref={passRef} placeholder='Password...' className='form-control' type="text" id="pass" />):
                            (<input ref={passRef} placeholder='Password...' className='form-control' type="password" id="pass" />)
                        }
                        {
                            isShow ? (<FaEye onClick={toggle} className='absolute right-0 top-[35%]'/>):
                            (<FaEyeSlash onClick={toggle} className='absolute right-0 top-[35%]'/>)
                        }
                    </div>
                </div>
                <div className="flex w-full justify-end">
                    <Button handleClick={logIn} type='button'>
                        Log In
                    </Button>
                </div>
            </form>
        </section>
        <section className='w-1/2 h-full p-10'>
            <article className='w-full h-auto text-center'>
                <h1 className='font-bold text-3xl'>All User Informations</h1>
            </article>
            <article style={{scrollbarWidth:'none'}} className='w-full overflow-y-scroll h-[80vh] flex flex-col gap-2 p-14'>
                {
                    (list.length > 0) ?
                    list.map((obj,index)=>(
                        <List {...obj} handleClick={click}  key={index} />
                    ))
                    :
                    (
                        <p className='text-center text-gray-500'>There's no recorded.</p>
                    )
                }
            </article>
        </section>
    </main>
  )
}

export default Layout
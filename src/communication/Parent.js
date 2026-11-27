import React, { useState } from 'react'
import Child1 from './Child1'
~import Child2 from './Child2'

const Parent = () => {

    const [msg, setMsg] = useState("")

    const getMessage = (data) => {
        setMsg(data)
    }

    const [udata, setUdata] = useState()

const getUserData = (data)=>{
    setUdata(data)
}

    return (
        <div>
            {/* <Child1 getMsg={getMessage} />

            <h1>MESSAGE FROM CHILD : {msg}</h1> */}


            <Child1 getMsg={getMessage} />
            <Child2 user={udata}/> 
        </div>
    )
}

export default Parent
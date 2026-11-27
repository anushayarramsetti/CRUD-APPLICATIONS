import React,{useState} from 'react'

const Child1 = (props) => {

    const sendMsg = ()=>{
        props.getMsg("HII THIS IS CHILD COMPOENNT")
    }
    const [userdata, setUserdata] = useState({
    name: "VISHAl",
    age: 25,
    gender: "male",
    location: "HYD"
})

const sendUserdata = ()=>{
    props.getUser(userdata)
}

    return (
        <div>Child1
            <button onClick={()=>sendMsg()}>PASS THE DATA</button>
        </div>
    )
}

export default Child1
import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
function Home() {
    const navigate = useNavigate()
    const handlebtn = ()=>{
        navigate('/Contact')
    }
    return(
        <>
<div className="bg-red-200">Home
    <Link to={'/About'}><p>About</p></Link>
    <Link to={'/Contact'}><p>Contact</p></Link>
<button onClick={handlebtn}>Contact</button>
</div>
        </>
    )
}
export default Home
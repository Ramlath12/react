import React from "react";
import { Link } from "react-router-dom";
function About() {
    return(
        <>
<div>About
    <Link to={'/'}><p>About</p></Link>
    <Link to={'/Contact'}><p>Contact</p></Link>

</div>
        </>
    )
}
export default About
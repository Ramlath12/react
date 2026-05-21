import React from "react";
import { Link } from "react-router-dom";
function Contact() {
    return(
        <>
<div>Contact
    <Link to={'/About'}><p>About</p></Link>
    <Link to={'/'}><p>Contact</p></Link>

</div>
        </>
    )
}
export default Contact
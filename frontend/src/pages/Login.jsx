import React from "react";
import Form from "../components/form";

function Login() {
    return <Form route="/api/user/token/" method="login"/>
}

export default Login;
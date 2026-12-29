import {Col, Row} from "antd";
import Title from "antd/lib/typography/Title";
import Router, { useRouter } from "next/router";
import React, {useEffect, useState} from "react";
import {useSelector, useDispatch} from "react-redux";
import jwt from "jsonwebtoken"
import { clearToken, logInRedirect, logOutFalse } from "../../redux/slices/authSlice";
import { useEffectCleanUp } from "../../lib/func";


const authenticatedRoute = (Component = null, options = {}) => {
  const AuthenticatedRoute = () => {
    const {auth} = useSelector((state) => state);
    const {asPath} = useRouter()
    const router = useRouter()
    // console.log(auth)
    const [loaded, setLoaded] = useState(false);
    const dispatch = useDispatch()

    useEffect(() => {
      if (!auth.isLoggedIn) {
        Router.push(options.path || "/admin/auth/login");
        return useEffectCleanUp
      }
      const token = auth?.token
      if(!token){
        Router.push("/admin/auth/login")
        return useEffectCleanUp
      }
      // Only the expiry can be checked here. The backend verifies the signature
      // on every admin request, so the signing secret must stay on the server.
      const decoded = jwt.decode(token)
      if(!decoded?.exp || decoded.exp * 1000 <= Date.now()){
        dispatch(clearToken())
        dispatch(logOutFalse())
        dispatch(logInRedirect(asPath))
        Router.push("/admin/auth/login")
        return useEffectCleanUp
      }
      setLoaded(true);
    }, []);
    // console.log(auth)
    return (
      <>
        {!loaded ? (
          <Row justify="center" align="middle" style={{height: "100vh"}}>
            <Col xs={24}>
              <Title type={2} style={{textAlign: "center"}}>
                Loading...
              </Title>
            </Col>
          </Row>
        ) : (
          <Component auth={auth} />
        )}
      </>
    );
  };
  return AuthenticatedRoute;
};

export default authenticatedRoute;